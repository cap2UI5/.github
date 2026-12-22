<p align="center">
  <a href="https://cap2ui5.github.io/"><img src="https://raw.githubusercontent.com/cap2UI5/.github/main/profile/cover.svg" alt="cap2UI5 — Build UI5 apps purely in JavaScript" width="100%"></a>
</p>

<p align="center">
  <a href="https://cap2ui5.github.io/samples/lab.html"><strong>Open the playground ↗</strong></a> &nbsp; · &nbsp;
  <a href="https://cap2ui5.github.io/docs/guide/getting-started">Quickstart</a> &nbsp; · &nbsp;
  <a href="https://cap2ui5.github.io/samples/">76 examples</a> &nbsp; · &nbsp;
  <a href="https://cap2ui5.github.io/docs/">Documentation</a>
</p>

[![npm](https://img.shields.io/npm/v/@cap2ui5/cds-plugin?label=cds-plugin)](https://www.npmjs.com/package/@cap2ui5/cds-plugin)
[![CI](https://github.com/cap2UI5/cap2UI5/actions/workflows/ci.yml/badge.svg)](https://github.com/cap2UI5/cap2UI5/actions/workflows/ci.yml)
[![Samples](https://github.com/cap2UI5/samples/actions/workflows/test.yml/badge.svg)](https://github.com/cap2UI5/samples/actions/workflows/test.yml)
[![MIT](https://img.shields.io/badge/license-MIT-177969)](https://github.com/cap2UI5/cap2UI5/blob/main/LICENSE)

Write UI5 views and event handlers in **JavaScript or TypeScript** alongside your CAP services.
The plugin hosts the abap2UI5 runtime. The browser renders UI5 controls, CAP handles events and your database stores the draft.

[For developers](https://cap2ui5.github.io/docs/guide/getting-started) · [For managers](https://cap2ui5.github.io/docs/guide/managers) · [For architects](https://cap2ui5.github.io/docs/guide/architects)

## Try it in your browser

- Design a form in the [Layout Editor](https://cap2ui5.github.io/samples/studio.html?tool=layout) or describe it in the [AI App Builder](https://cap2ui5.github.io/samples/studio.html?tool=builder). Export a CAP project from the playground.
- [Convert an ABAP class](https://cap2ui5.github.io/samples/studio.html?tool=convert) and review the JavaScript side by side with your source.
- [Explore simulated integrations](https://cap2ui5.github.io/samples/studio.html?tool=integrations) or [take over an order from an agent](https://cap2ui5.github.io/samples/studio.html?tool=agent). Both demos use local data.

## Start with one event

In a CAP project with the CDS development kit installed, run

```sh
npm add @cap2ui5/cds-plugin
cds add cap2ui5
cds watch
```

| If you work with | Start here |
| --- | --- |
| CAP and Node.js | [Build a screen](https://cap2ui5.github.io/docs/guide/typescript) · [Plugin source](https://github.com/cap2UI5/cap2UI5) |
| ABAP | [Translate an app](https://cap2ui5.github.io/docs/guide/migration-from-abap2ui5) · [Compare original and JavaScript](https://github.com/cap2UI5/samples) |
| AI agents | [Connect over MCP](https://cap2ui5.github.io/docs/guide/agents) · [Try a human handover](https://cap2ui5.github.io/) |
| SAP integrations | [Run OData, RFC and workflow examples with mocks](https://github.com/cap2UI5/samples-stack) |

## From a search to a purchase approval

[![Purchase order list with supplier, amount and status. Open the walkthrough](https://cap2ui5.github.io/orders.png)](https://cap2ui5.github.io/#walkthrough)

An agent finds open orders. A reviewer checks the supplier and submits a request.
The admin view records the decision. [Watch the 21-second demo](https://cap2ui5.github.io/#walkthrough) or
[run the workshop locally](https://github.com/cap2UI5/samples-stack/blob/main/WORKSHOPS.md#purchase-approvals).

## Join the project

[Ask a question](https://github.com/cap2UI5/cap2UI5/discussions) ·
[Find a first issue](https://github.com/issues?q=org%3Acap2UI5+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) ·
[Contribute](https://github.com/cap2UI5/.github/blob/main/CONTRIBUTING.md) ·
[Roadmap](https://github.com/cap2UI5/.github/blob/main/ROADMAP.md) ·
[Improve the docs](https://github.com/cap2UI5/docs)
