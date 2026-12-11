#!/usr/bin/env python3
"""
Fallback deployer for environments where `now-sdk install` cannot authenticate
to sn_appclient_upload_processor.do (it only accepts an interactive session).

Loads the Fluent build output (dist/app) into a remote update set through the
Table API, previews and commits it with the CI/CD Update Set API, then publishes
flows/actions through the same endpoint `now-sdk install` uses. Every call is a
REST call, so basic auth / OAuth works.

Usage: INSTANCE=https://<instance>.service-now.com python3 tools/deploy-updateset.py
Auth:  SN_USER/SN_PASSWORD env vars, or none if a proxy injects credentials.
"""
import base64, json, os, re, ssl, sys, time, glob, urllib.request, urllib.error
import xml.etree.ElementTree as ET

INSTANCE = os.environ['INSTANCE'].rstrip('/')
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dist', 'app')
ctx = ssl.create_default_context(cafile=os.environ.get('SSL_CERT_FILE') or None)
HDR = {'Accept': 'application/json', 'Content-Type': 'application/json'}
if os.environ.get('SN_USER'):
    HDR['Authorization'] = 'Basic ' + base64.b64encode(f"{os.environ['SN_USER']}:{os.environ['SN_PASSWORD']}".encode()).decode()


def call(method, path, body=None, params=''):
    url = f'{INSTANCE}/{path.lstrip("/")}' + (('?' + params) if params else '')
    req = urllib.request.Request(url, method=method, headers=HDR, data=json.dumps(body).encode() if body is not None else None)
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=300) as r:
            txt = r.read().decode()
            return r.status, (json.loads(txt) if txt else {})
    except urllib.error.HTTPError as e:
        txt = e.read().decode()
        try:
            return e.code, json.loads(txt)
        except Exception:
            return e.code, {'raw': txt[:500]}


def poll(progress_id, label):
    for _ in range(120):
        st, r = call('GET', f'api/sn_cicd/progress/{progress_id}')
        res = r.get('result', {})
        if res.get('status') in ('2', '3', '4'):
            print(f'  {label}: {res.get("status_label")} {res.get("status_message","")} {res.get("status_detail","")}'.rstrip())
            return res
        time.sleep(3)
    raise SystemExit(f'{label} timed out')


def main():
    scope_xml = glob.glob(os.path.join(ROOT, 'scope', 'sys_app_*.xml'))[0]
    app = ET.parse(scope_xml).getroot().find('sys_app')
    scope_id = app.findtext('sys_id'); scope = app.findtext('scope'); name = app.findtext('name'); version = app.findtext('version')

    st, r = call('GET', 'api/now/table/sys_app', params=f'sysparm_query=sys_id={scope_id}&sysparm_fields=sys_id')
    if not r.get('result'):
        fields = {c.tag: (c.text or '') for c in app if c.tag not in ('sys_scope', 'sys_update_name')}
        st, r = call('POST', 'api/now/table/sys_app', fields)
        print('created sys_app', st, r.get('result', {}).get('sys_id') or r)
    else:
        print('sys_app exists')

    st, r = call('POST', 'api/now/table/sys_remote_update_set', {
        'name': f'{name} {version} (Fluent build {time.strftime("%Y-%m-%d %H:%M")})',
        'state': 'loaded', 'application': scope_id, 'application_name': name, 'application_scope': scope,
        'description': 'Loaded from the Fluent build output by tools/deploy-updateset.py'})
    rus = r['result']['sys_id']
    print('remote update set', rus)

    # Schema first, then everything else, then seed data.
    def rank(p):
        b = os.path.basename(p)
        if b.startswith('sys_db_object'): return 0
        if b.startswith('sys_dictionary'): return 1
        if b.startswith(('sys_documentation', 'sys_choice', 'sys_number')): return 2
        if '/unload/' in p: return 9
        return 5
    files = sorted(glob.glob(os.path.join(ROOT, 'update', '*.xml')) + glob.glob(os.path.join(ROOT, 'author_elective_update', '*.xml')) +
                   glob.glob(os.path.join(ROOT, 'unload', '*.xml')), key=lambda p: (rank(p), p))
    t0 = time.time()
    for i, p in enumerate(files):
        payload = open(p, encoding='utf-8').read()
        root = ET.fromstring(payload)
        rec = list(root)[0]
        update_name = os.path.basename(p)[:-4]
        table = root.get('table') or rec.tag
        stamp = time.strftime('%Y-%m-%d %H:%M:%S', time.gmtime(t0 + i))
        st, r = call('POST', 'api/now/table/sys_update_xml', {
            'remote_update_set': rus, 'name': update_name, 'payload': payload, 'action': rec.get('action', 'INSERT_OR_UPDATE'),
            'type': table, 'target_name': update_name, 'application': scope_id, 'category': 'customer',
            'update_domain': 'global', 'sys_recorded_at': stamp})
        if st >= 300:
            raise SystemExit(f'failed to load {update_name}: {st} {r}')
    print(f'loaded {len(files)} updates')

    st, r = call('POST', f'api/sn_cicd/update_set/preview/{rus}')
    res = poll(r['result']['links']['progress']['id'], 'preview')
    st, r = call('GET', 'api/now/table/sys_update_preview_problem',
                 params=f'sysparm_query=remote_update_set={rus}&sysparm_fields=type,description,sys_id&sysparm_display_value=true')
    problems = r.get('result', [])
    for pr in problems:
        print('  problem:', pr['type'], '-', pr['description'][:200])
    if any(pr['type'].lower() == 'error' for pr in problems) and os.environ.get('ACCEPT_PROBLEMS') != '1':
        raise SystemExit('Preview has errors. Review them, then rerun with ACCEPT_PROBLEMS=1 to skip those updates.')
    for pr in problems:  # skip the remote update for any problem we accept
        call('PATCH', f'api/now/table/sys_update_preview_problem/{pr["sys_id"]}', {'status': 'ignored'})

    st, r = call('POST', f'api/sn_cicd/update_set/commit/{rus}', params='force_commit=true')
    poll(r['result']['links']['progress']['id'], 'commit')

    # Publish flows and custom actions (same endpoint now-sdk install uses).
    flows = [{'sys_id': os.path.basename(p)[len('sys_hub_flow_'):-4], 'active': '', 'state': ''}
             for p in glob.glob(os.path.join(ROOT, 'update', 'sys_hub_flow_*.xml'))]
    actions = [{'sys_id': os.path.basename(p)[len('sys_hub_action_type_definition_'):-4], 'active': '', 'state': ''}
               for p in glob.glob(os.path.join(ROOT, 'update', 'sys_hub_action_type_definition_*.xml'))]
    st, r = call('POST', 'api/now/wfa_fluent/activate_flows', {'flows': flows, 'actions': actions},
                 params=f'sysparm_transaction_scope={scope_id}')
    print('activate flows:', st, json.dumps(r.get('result', r))[:800])


if __name__ == '__main__':
    main()
