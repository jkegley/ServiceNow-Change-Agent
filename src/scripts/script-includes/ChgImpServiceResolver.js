/**
 * Resolves the change's primary application service and its known
 * (CMDB-recorded) dependants. Deterministic; no LLM involvement.
 *
 * Resolution order (design: "affected CIs -> service membership from AWS
 * tags; fall back to the change's Service field, then the agent reading the
 * text"):
 *   1. Affected CIs (task_ci + change.cmdb_ci):
 *      a. the CI is itself a service
 *      b. service membership (svc_ci_assoc) - tag-based services => aws_tag
 *      c. a service that depends on the CI in cmdb_rel_ci
 *   2. change.business_service  => submitter
 *   3. unresolved               => the agent picks from the candidate list
 */
var ChgImpServiceResolver = Class.create();
ChgImpServiceResolver.prototype = {
    initialize: function () {
        this.tagClasses = ChgImpConfig.getList('tag_service_classes', 'cmdb_ci_service_by_tags');
        this.relTypeNames = ChgImpConfig.getList('dependency_rel_types', 'Depends on::Used by');
    },

    /** @returns {{serviceId: string, source: string, affectedCis: Array}} */
    resolvePrimary: function (changeGr) {
        var cis = this.getAffectedCis(changeGr);
        var ciIds = cis.map(function (c) {
            return c.id;
        });
        var tally = {}; // serviceId -> {count, source}

        var add = function (serviceId, source) {
            if (!serviceId) return;
            if (!tally[serviceId]) tally[serviceId] = { count: 0, source: source };
            tally[serviceId].count++;
            if (source === 'aws_tag') tally[serviceId].source = 'aws_tag';
        };

        // 1a. CI is itself a service
        for (var i = 0; i < cis.length; i++) {
            if (this._isService(cis[i].className)) add(cis[i].id, this._sourceFor(cis[i].className));
        }

        if (ciIds.length) {
            // 1b. service membership (Service Mapping / tag-based service families)
            var assoc = new GlideRecord('svc_ci_assoc');
            if (assoc.isValid()) {
                assoc.addQuery('ci_id', 'IN', ciIds.join(','));
                assoc.setLimit(200);
                assoc.query();
                while (assoc.next()) {
                    var svc = assoc.service_id.getRefRecord();
                    if (svc && svc.isValidRecord())
                        add(svc.getUniqueValue(), this._sourceFor(svc.getValue('sys_class_name')));
                }
            }

            // 1c. a service that depends on the CI
            var rel = new GlideRecord('cmdb_rel_ci');
            rel.addQuery('child', 'IN', ciIds.join(','));
            rel.addQuery('parent.sys_class_name', 'INSTANCEOF', 'cmdb_ci_service');
            rel.setLimit(200);
            rel.query();
            while (rel.next()) {
                add(rel.getValue('parent'), this._sourceFor(rel.parent.sys_class_name + ''));
            }
        }

        var best = null;
        for (var id in tally) {
            if (!best || tally[id].count > tally[best].count) best = id;
        }
        if (best) return { serviceId: best, source: tally[best].source, affectedCis: cis };

        // 2. Service field on the change
        var bs = changeGr.getValue('business_service');
        if (bs) return { serviceId: bs, source: 'submitter', affectedCis: cis };

        // 3. Agent will infer from text
        return { serviceId: '', source: 'change_text', affectedCis: cis };
    },

    /** Affected CIs: name + class only (data minimisation). */
    getAffectedCis: function (changeGr) {
        var seen = {};
        var out = [];
        var push = function (gr) {
            var id = gr.getUniqueValue();
            if (seen[id]) return;
            seen[id] = true;
            out.push({ id: id, name: gr.getValue('name'), className: gr.getValue('sys_class_name') });
        };
        var primary = changeGr.cmdb_ci.getRefRecord();
        if (primary && primary.isValidRecord()) push(primary);

        var tci = new GlideRecord('task_ci');
        tci.addQuery('task', changeGr.getUniqueValue());
        tci.setLimit(100);
        tci.query();
        while (tci.next()) {
            var ci = tci.ci_item.getRefRecord();
            if (ci && ci.isValidRecord()) push(ci);
        }
        return out;
    },

    /**
     * Services that depend on the given service (parent depends on child) in
     * the CMDB, via the configured relationship types. These are deterministic
     * impacted parties and are auto-routed without the agent.
     */
    getKnownDependants: function (serviceId) {
        var out = [];
        if (!serviceId) return out;
        var rel = new GlideRecord('cmdb_rel_ci');
        rel.addQuery('child', serviceId);
        rel.addQuery('type.name', 'IN', this.relTypeNames.join(','));
        rel.addQuery('parent.sys_class_name', 'INSTANCEOF', 'cmdb_ci_service');
        rel.setLimit(100);
        rel.query();
        var seen = {};
        while (rel.next()) {
            var pid = rel.getValue('parent');
            if (seen[pid] || pid === serviceId) continue;
            seen[pid] = true;
            out.push({ id: pid, name: rel.parent.name + '', relId: rel.getUniqueValue() });
        }
        return out;
    },

    _isService: function (className) {
        if (!className) return false;
        // Scoped-safe hierarchy check (TableUtils is global-only).
        var hier = new GlideTableHierarchy(String(className)).getTables();
        for (var i = 0; i < hier.length; i++) if (String(hier[i]) === 'cmdb_ci_service') return true;
        return false;
    },

    _sourceFor: function (className) {
        return this.tagClasses.indexOf(String(className)) > -1 ? 'aws_tag' : 'affected_ci';
    },

    type: 'ChgImpServiceResolver',
};
