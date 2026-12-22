# cap2UI5 roadmap

[Stable 0.11.0](https://cap2ui5.github.io/docs/guide/versions) ships the
plugin, translator and agent with samples 0.5.3 and runtime 1.152.0.
Version 0.11.0 adds a queue timeout, CRUD and master-detail templates in the
CLI, DELETE WHERE translation and literal row defaults. All 76 gallery
TypeScript downloads are checked with two compilers.

[Project status](https://cap2ui5.github.io/status.html) tracks CI and load results.

| Proposed milestone | Acceptance evidence |
| --- | --- |
| Generator preview | Install create-cap2ui5 from npm and run Hello, CRUD, master-detail and bookshop projects. |
| 0.12.0 | Compare one and four processes, reject overload before transactions, demonstrate user and tenant isolation with the upstream runtime. |
| 0.13.0 | Build the MTA locally, then validate identity, destinations, Work Zone, order approvals and tenant isolation in an approved test space. |
| 0.14.0 | Translate 100 pinned ABAP classes. Report translations and differential tests separately. |
| 1.0 | Document the supported API, migration guarantees and operating limits. Rehearse upgrades, rollback and cloud deployment. |

At release time follow [the channel checklist](RELEASE.md) and update
[the guide](https://cap2ui5.github.io/docs/guide/roadmap).
