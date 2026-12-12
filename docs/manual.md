# Change Impact Agent — Administration, Configuration, and Use

Dec 12, 2026 · Jake Kegley

← [Back to README](../README.md)

## Overview

Change Impact Agent is a scoped app (`x_312586_chgimp`) that classifies every normal change as isolated or cross-impact. It routes approvals to the owners of the impacted services, and it builds service-to-service CMDB relationships from detections that owners confirmed. It is built with the ServiceNow Fluent SDK 4.15.

This build covers Phases 1–2 of the design: advisory assessment, owner confirmation, relationship building and approval routing. CAB Workbench escalation (Phase 3) is not built.

## How it works

```
change enters Assess ─┐
plan/CI edited in Assess ─┼─► queued Impact Assessment ─► event x_312586_chgimp.assess ─► Script Action
Re-assess (related link) ─┘        (one trigger path)        1. Prepare   (resolve service, known deps, catalog, input hash)
                                                             2. LLM call  (ChgImpLLMProvider: the only swap point)
                                                             3. Apply     (validate, write suggestions, routing, work note)
```

- **Primary service.** The app tries these sources in order: affected CIs (the CI is itself a service, then service membership — tag-based services are labelled `aws_tag` — then a service that depends on the CI), then the change's Service field, then the model reading the change text.
- **Known dependencies.** These are `cmdb_rel_ci` "Depends on::Used by" parents of the primary service. They are auto-routed without the model.
- **Agent suggestions.** The model may only name services from the cached candidate catalog, by sys_id. Anything else is dropped, and the drop is recorded on the assessment.
- **Unchanged input.** If the input hash is unchanged (change text, service, CIs, dependencies, prompt version and model), the last result is reused and no call is made.
- **Failures.** A failure never blocks the change. The assessment is marked `error` and routed to `fallback_cab`, a work note says so, and deterministic dependencies are still routed.
- **Owner decisions.** Owners confirm or dismiss suggestions; a dismissal needs a reason. Decisions survive re-assessment.
- **Relationship candidates.** A confirmed agent suggestion creates or increments a relationship candidate (parent = impacted service, child = primary). The parent service's owner validates it from a weekly digest. Validated candidates are written to the CMDB through IRE (`sn_cmdb.IdentificationEngine`), never by direct insert.

## Routing

Routing is stored on the assessment.

| Result | Routing |
|---|---|
| insufficient_detail | `return_to_owner` |
| low confidence (any classification) | `owner_confirmation` |
| cross_impact, or any auto-routed dependency | `impacted_groups` |
| isolated + high confidence, nothing auto-routed | `technical_only` |
| isolated + medium | `owner_confirmation` |
| model/validation error | `fallback_cab` |

## Phases

The phase is set by `x_312586_chgimp.phase`.

- **Always on.** A normal change can't enter Assess until "Touches another team?" is answered.
- **1, advisory (default).** Assess, suggest, confirm and build relationships. Approvals are unchanged.
- **2, routing.** Adds the following:
  - Blocks Assess → Authorize while suggestions are still `suggested`, or while the plan was judged `insufficient_detail`.
  - On entering Authorize, asks each confirmed or auto-routed service's support group to approve. The approver rows (`sysapproval_approver`) point at the change's latest assessment, not the change. The OOB Normal flows own the change's approval rollup, and they cancel any other approver on the change when CAB finishes. The first decision in a group settles it. Members get the "ChgImp - Impact approval requested" email, and the change form has an Impact Approvals related list.
  - Groups with no active members, services with no support group, and the change's own assignment group are not asked. The first two are listed in a work note for the change manager.
  - Holds Authorize → Scheduled until every group has approved, then advances the change itself.
  - If the change is cancelled or closed, or goes back from Authorize to New or Assess, its pending impact approvals become "No longer required" so they leave approvers' queues. Groups are asked again when the change returns to Authorize; a group that already decided keeps its decision.
  - Users explicitly granted `change_manager` (property `gate.bypass_role`) bypass the gates. This is a direct role grant; admin's implicit roles don't count.

### Change model gates

Gates are additive transition conditions on the OOB Normal change model (`src/fluent/change-model/transition-conditions.now.ts`): New → Assess, Assess → Authorize and Authorize → Scheduled. The model's own "Check State Transition" rule enforces them on every channel and names the failed condition. Scoped before-rules were tried first; their aborts did not hold on `change_request`. No OOB transition, condition, policy or flow is modified.

As a result, **Phase 2 adds impact approvals but does not remove CAB approval for isolated changes**. Removing CAB from `technical_only` changes is a decision on the baseline approval policy, and it needs the audit-control sign-off the design calls out.

## What's in the app

| Area | Files |
|---|---|
| Tables | `src/fluent/tables/*`: assessment, suggestion, rel_candidate, prompt, svc_catalog; `x_312586_chgimp_cross_team` on change_request |
| Server logic | `src/scripts/script-includes/*` (ChgImpConfig, ServiceResolver, Catalog, LLMProvider, ResponseValidator, Engine, Relationships, Approvals, Gates; Gates is public because the change model calls it) |
| Run path | event + Script Action in `src/fluent/config/events.now.ts`. A Flow Designer flow ran this originally; it was removed because action snapshots would not republish on the PDI. The three Flow actions in `src/fluent/actions/actions.now.ts` remain for anyone who wants to rebuild a flow on them. |
| Change model gates | `src/fluent/change-model/transition-conditions.now.ts` |
| Business rules | `src/fluent/business-rules/*` (all scoped; none global) |
| UI actions | Re-assess impact (change), Confirm/Dismiss (suggestion), Validate/Reject (candidate) |
| Jobs | nightly catalog rebuild, weekly relationship digest, 10-minute sweeper for stalled assessments |
| Security | roles `x_312586_chgimp.user` (contained by itil) and `.admin`; ACLs in `src/fluent/security/acls.now.ts` |
| UI | forms, related lists on the change form (entries added to the OOB container), "Change Impact" navigator menu |

## Post-install setup

1. **Connection & Credential alias.** Open *Connections & Credentials > Connection & Credential Aliases > Change Impact Agent - LLM*, click **Create New Connection & Credential**, and set the base URL to `https://api.anthropic.com` (or the InfoSec-approved endpoint).
   - **Then open the credential and enter the key there.** Go to *Connections & Credentials > Credentials > Change Impact Agent - LLM Key* and paste a Claude Console API key (`sk-ant-api…`) into **API Key**. On the test PDI, a key typed into the alias form was not saved to the credential. Assessments then fail with "has no API key" and route to CAB.
   - The key lives only in that `api_key_credentials` record. The app reads it through `sn_cc.ConnectionInfoProvider` and never needs table access to credentials, so if a script ever triggers an automatic cross-scope grant on `api_key_credentials`, delete the grant.
2. **Switch provider.** Set `x_312586_chgimp.llm.provider` to `anthropic`. It ships as `mock`, a deterministic heuristic, so you can exercise the full pipeline without an external call.
3. **Scope the candidate catalog.** Set `x_312586_chgimp.catalog.service_query` (default `operational_status=1`) to your application services. Then run the job *Change Impact - Rebuild candidate service catalog*.
4. **Phase 2.** Set `x_312586_chgimp.phase` to `2` once the Phase 1 gate is met.

Property values in the source are install defaults: re-installing the app resets them, so record any instance-specific changes.

### System properties

| Property | Default | Purpose |
|---|---|---|
| `phase` | `1` | 1 = advisory. 2 = also route group approvals and enforce the Authorize gates. |
| `llm.provider` | `mock` | `mock` (deterministic heuristic, no external call) or `anthropic`. |
| `llm.alias_name` | `Change Impact Agent - LLM` | Connection & Credential alias holding the endpoint and API key. |
| `llm.model` | `claude-opus-5-5` | Model id sent to the provider. |
| `llm.effort` | `low` | Reasoning effort. Raise only if evals show a gain. |
| `llm.max_tokens` | `4000` | Maximum output tokens per call. |
| `llm.timeout_seconds` | `60` | HTTP timeout per attempt. |
| `llm.retries` | `1` | Retries on timeout, 429 or 5xx. |
| `llm.refusal_fallback` | `true` | Ask the API to retry a declined request on a fallback model. |
| `catalog.service_query` | `operational_status=1` | Encoded query on `cmdb_ci_service` selecting the services the agent may name. |
| `catalog.max_services` | `300` | Upper bound on candidate services sent to the model. A truncated catalog is flagged. |
| `catalog.max_age_hours` | `36` | Rebuild the catalog on demand when older than this. |
| `dependency_rel_types` | `Depends on::Used by` | `cmdb_rel_type` names treated as service dependencies. |
| `queue.sweep_minutes` | `10` | Assessments queued longer than this are picked up by the sweeper job. |
| `gate.bypass_role` | `change_manager` | Users explicitly granted this role can move a change past the gates. |

All names are prefixed with `x_312586_chgimp.`.

## LLM call

`ChgImpLLMProvider` calls the Anthropic Messages API (`POST /v1/messages`):

- **Model and effort:** model `claude-opus-5-5` and effort `low`, both set by property.
- **Structured output:** the JSON schema is passed in `output_config.format`, and `ChgImpResponseValidator` checks the response again.
- **Refusals:** server-side refusal fallback is on (`anthropic-beta: server-side-fallback-2026-07-01`, `fallbacks: "default"`); turn it off with `llm.refusal_fallback`. A `refusal` or `max_tokens` stop is treated as an error and routed to CAB.
- **Timeout and retry:** 60 s timeout and one retry on timeout, 429 or 5xx.
- **No temperature:** the design asks for a low temperature, but current models reject sampling parameters. Determinism comes from the schema, low effort and the validator instead.

The design names a Flow Designer REST step. The call runs in script instead (`RESTMessageV2` inside `ChgImpLLMProvider`), started by the *ChgImp - Run impact assessment* Script Action. The provider is still the single swap point. The Flow Designer flow was dropped because custom-action snapshots would not republish on the PDI.

**Cost.** A typical assessment uses about 4k input and 300 output tokens on `claude-opus-5-5`, roughly $0.02. An unchanged input hash reuses the last result, so re-saving a change makes no call.

## Deploying

```bash
npm install
npx @servicenow/sdk build
npx @servicenow/sdk install
```

**Removing a column.** Deleting a column from the Fluent source does not drop it on install. The platform matches columns by table and element, not by the sys_id that `keys.ts` tracks, so the generated delete misses. After an install that removes a column, delete it on the instance under *System Definition > Tables*. Other record types (rules, script includes, UI actions, ACLs, flows) are deleted as expected.

`tools/deploy-updateset.py` is a fallback for environments where `now-sdk install` cannot authenticate to the upload processor, for example behind a credential-injecting proxy. It loads the same build output as a remote update set and previews and commits it with the CI/CD API.

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Assessment in `error` with "has no API key", routed to CAB | Key was typed into the alias form, not the credential | Paste the key into *Credentials > Change Impact Agent - LLM Key* |
| Every assessment looks heuristic | `llm.provider` is still `mock` | Set it to `anthropic` |
| Suggestions never name a service you expected | Service isn't in the candidate catalog | Widen `catalog.service_query` and rebuild the catalog |
| Assessment stuck in `queued` | Event or Script Action didn't run | The sweeper job picks it up after `queue.sweep_minutes`; check the System Log |
| Removed column still on the table | Install doesn't drop columns | Delete it under *System Definition > Tables* |

## Known gaps and roadmap

- **Phase 3, CAB Workbench escalation**, is not built.
- **Removing CAB for `technical_only` changes** is deliberately not done. It needs a baseline approval policy decision and audit-control sign-off.
- **Flow Designer run path.** The three Flow actions remain for anyone who wants to rebuild the flow once action snapshots republish reliably.
