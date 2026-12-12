# Change Impact Agent for ServiceNow

**Find out which other teams a change will touch, and get their approval before it ships.**

![Version](https://img.shields.io/badge/version-0.0.1-informational)
![ServiceNow scoped app](https://img.shields.io/badge/ServiceNow-scoped%20app-62d84e)
![Fluent SDK](https://img.shields.io/badge/Fluent%20SDK-4.15-blue)

[Website](https://jkegley.github.io/ServiceNow-Change-Agent/) · [Administration guide](docs/manual.md) · [Routing](docs/manual.md#routing) · [Post-install setup](docs/manual.md#post-install-setup)

---

Most change processes send everything to CAB because nobody can say for sure what a change will affect. The CMDB rarely knows every service-to-service dependency, so the people who would be hurt by a change often hear about it after it lands.

Change Impact Agent reads every normal change as it enters Assess. It works out the primary service, routes known CMDB dependencies straight away, and asks an AI model which other services the plan is likely to touch. Owners confirm or dismiss each suggestion, and the impacted support groups are asked to approve. Each confirmed detection teaches the CMDB a relationship it didn't have.

## Why it's different

- **Isolated or cross-impact, every time.** Each normal change gets a classification, a confidence and a routing decision, all stored on the assessment record.
- **The model can't invent services.** It may only name services from a cached candidate catalog, by sys_id. Anything else is dropped, and the drop is recorded.
- **Never blocks on failure.** If the model call fails, the change falls back to CAB with a work note, and known dependencies are still routed.
- **The CMDB gets smarter.** Confirmed suggestions become relationship candidates. Service owners validate them from a weekly digest, and the app writes them through IRE, never by direct insert.
- **Phased rollout.** Phase 1 is advisory and leaves approvals alone. Phase 2 adds impact approvals and Authorize gates, with no OOB transition, policy or flow modified.
- **Cheap and repeatable.** About $0.02 per assessment. An unchanged input hash reuses the last result, so re-saving a change makes no call.

## How it works

```mermaid
flowchart LR
    C["Normal change<br/>enters Assess"] --> A["Impact assessment<br/>(queued)"]
    A --> P["Prepare<br/>service · dependencies · catalog"]
    P --> L["LLM call<br/>Claude or mock"]
    L --> V["Apply<br/>validate · suggest · route"]
    V --> O["Owners confirm<br/>or dismiss"]
    O -->|Phase 2| G["Impacted groups<br/>approve"]
    O --> R["Relationship candidates<br/>→ CMDB via IRE"]
```

1. **Assess.** When a change enters Assess, or its plan or CIs change, the app queues an impact assessment. It resolves the primary service and auto-routes known `Depends on::Used by` dependencies.
2. **Suggest.** The model reads the change and names other services it is likely to touch, with evidence and a dependency type (data, interface, shared component or process). The validator drops anything outside the catalog.
3. **Route.** The assessment is routed to technical approval only, impacted group approvals, owner confirmation, back to the change owner, or the current CAB process. In Phase 2, impacted support groups approve before the change can be scheduled.

See [Routing](docs/manual.md#routing) and [Phases](docs/manual.md#phases) for the full rules.

## Install

Requirements: a ServiceNow instance you can deploy scoped apps to, and Node.js. Try it on a [personal developer instance](https://developer.servicenow.com/) first.

1. Clone this repository.
2. Authenticate the ServiceNow SDK to your instance: `npx @servicenow/sdk auth --add <instance-url>`.
3. Build and install:

   ```bash
   npm install
   npx @servicenow/sdk build
   npx @servicenow/sdk install
   ```

4. When the install finishes, the **Change Impact Agent** app (`x_312586_chgimp`) appears on the instance. Grant `x_312586_chgimp.admin` to your platform team; `itil` users get `x_312586_chgimp.user` automatically.
5. Follow [Post-install setup](docs/manual.md#post-install-setup) to add the API key, switch the provider from `mock` to `anthropic` and scope the candidate catalog.

The app ships with a deterministic `mock` provider, so you can exercise the full pipeline before connecting a model. If `now-sdk install` can't authenticate, see the update-set fallback in [Deploying](docs/manual.md#deploying).

## Documentation

The [administration guide](docs/manual.md) covers:

- [How it works](docs/manual.md#how-it-works)
- [Routing](docs/manual.md#routing)
- [Phases](docs/manual.md#phases) and [change model gates](docs/manual.md#change-model-gates)
- [What's in the app](docs/manual.md#whats-in-the-app)
- [Post-install setup](docs/manual.md#post-install-setup) and [system properties](docs/manual.md#system-properties)
- [LLM call](docs/manual.md#llm-call)
- [Deploying](docs/manual.md#deploying)
- [Troubleshooting](docs/manual.md#troubleshooting)

## Roadmap

Change Impact Agent is at version 0.0.1 and covers Phases 1–2 of the design. CAB Workbench escalation (Phase 3) is not built, and Phase 2 does not yet remove CAB approval for isolated changes. See [Known gaps and roadmap](docs/manual.md#known-gaps-and-roadmap).

## Contributing

Issues and pull requests are welcome. Use a personal developer instance, keep each change focused, and update [docs/manual.md](docs/manual.md) when behavior, fields or properties change. Never commit instance URLs, credentials or API keys.

© 2026 Jake Kegley
