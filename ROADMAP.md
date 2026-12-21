# cap2UI5 roadmap

These are proposed milestones. Release tags and npm identify shipped work.
Discuss priorities in [Discussions](https://github.com/cap2UI5/cap2UI5/discussions).

| Target | User outcome | Acceptance check |
| --- | --- | --- |
| 0.9.1 | Keep all installation paths aligned | Verify registry peers, ZIP starter, homepage, stack and stable guide together. |
| 0.10 | Find a working example and adapt it in TypeScript | Open a sample by link, compare ABAP and JavaScript and start its downloaded project. |
| 0.11 | Deploy a CAP application with real integrations | Test a bound database and destination, role mapping and tenant isolation in a dedicated BTP space. |
| 0.12 | Run an agent-assisted workflow | Demonstrate a read, a handover and a human-confirmed change with audit evidence. |
| 0.13 | Size production processes | Compare 1 and 4 processes on PostgreSQL, publish tail latency and verify the upstream runtime contract before enabling overlap. |
| 1.0 | Upgrade against a documented public API | Publish supported versions, migration tests, compatibility policy and reproducible load results. |

At each release, link the release notes here, review remaining work and update
the stable documentation pins. Keep unreleased capabilities under Next.

## Shipped

[0.9.0](https://cap2ui5.github.io/docs/guide/versions) split the plugin,
translator and optional agent into separate packages. The stable quickstart
uses samples 0.5.1 and runtime 1.152.0.
