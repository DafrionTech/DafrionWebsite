# December 2026 product and website audit

Reviewed 9 December 2026. Labels distinguish code or reference evidence from release qualification. No private repository source is reproduced here.

| Area | Status | Evidence and boundary |
| --- | --- | --- |
| Dafrion enterprise model, evidence, governed changes, scenario work | Implemented in scoped workflows | Product-owner brief and implementation review; actual outcomes depend on configured data, validation and human approval. |
| Remote twin federation and distributed ownership | Planned | A federated read profile for external assertions does not establish remote ownership or resolution. |
| Dafrion Studio | In development | Native architecture workbench, domain explorer, domain and logic-flow views, Rust import, component map and dependency matrix reviewed against the current implementation. Generate lists cartridges; generation runs separately. Imported figures are read-only. |
| DigitalRust runtime and generated application targets | Implemented / demonstrated in bounded paths | [Public README](https://github.com/DafrionTech/DigitalRust) and [decision register](https://github.com/DafrionTech/DigitalRust/blob/main/docs/adr/README.md) document modular client/server components, standalone SQLite evidence and initial generation; generic generation and qualification remain open. |
| Dionysus model-aware visualization | Implemented in selected views | [DigitalRust README](https://github.com/DafrionTech/DigitalRust) and its public decision register. Editing, model binding and persistence vary by host and diagram. |
| Digital Thread | Partially implemented | [ADR-004](https://github.com/DafrionTech/DigitalRust/blob/main/docs/adr/ADR-004-digital-thread.md) and [evidence](https://github.com/DafrionTech/DigitalRust/blob/main/docs/certification/ADR-004-standards-evidence.md): OpenTelemetry/OTLP, CloudEvents/AsyncAPI and OpenFeature have framework evidence; generated bindings, real twin admission and production trust remain open. |
| Architecture analysis | Implemented in bounded paths | Current work includes DSM/dependency, coupling, cycles and FR–DP analysis. Coverage depends on the model and analysis path. |
| Customer Inquiry modernization | Demonstrated / under development | The documented FastAPI/SQLite path uses selected COBOL characterization comparisons. DigitalRust generation is a separate target; full migration and automatic preservation are not established. Agent integration depends on its runtime and configured services. |
| DAF 7 | Beta | [Beta 10 release](https://github.com/DafrionTech/DigitalArchitectureFramework/releases/tag/7.0.0-beta.10); Dafrion Core uses Beta 7. The DAF repository also documents iconography and shape scripts. |

## Website inventory and findings

- The identified Dafrion Technologies Site and its `/team/` and `/docs/` routes are in scope. The Sites account also has a personal practice site and an R3AKT site, but their ownership as Dafrion organization websites is not established by available metadata. No separate public DigitalRust site was identified in its repository; its public repository and technical documentation are linked.
- The previous site did not introduce the product family, Studio, DigitalRust or the December update, and named two people the owner asked to remove. Several outbound links now point to private repositories. An old bundled documentation snapshot reproduced source from a now-private repository; this proposed revision removes that snapshot and presents public-safe resources at the same documentation route. Earlier Git history remains unchanged and must be reviewed separately if historical removal is required.
- Contact delivery uses a Cloudflare Worker email binding and server-side sender and recipient secrets. It requires Cloudflare Email Routing and verified addresses; no deployment or real message was performed. Rate limiting is configured, but production abuse protection and delivery must be verified in the user's Cloudflare account.
- The new Worker is a proposed Cloudflare deployment target. The existing ChatGPT Site remains static until a separately approved migration/deployment is arranged; its hosting manifest is retained for the current deployment.
