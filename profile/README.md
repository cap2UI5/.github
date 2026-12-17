# cap2UI5

Build UI5 Apps Purely in JavaScript: abap2UI5 as a CAP plugin.

Write SAPUI5 apps as plain JavaScript classes in your CAP project - without a separate
frontend, without an OData service of their own, without a manifest to tune.

**Documentation:** <https://cap2ui5.github.io/docs/>

## Projects

| Project | What it does | Status |
| --- | --- | --- |
| [cap2UI5](https://github.com/cap2UI5/cap2UI5) | The CAP plugin `@cap2ui5/cds-plugin`, the ABAP-to-JavaScript translator `abap2js` and an MCP endpoint for agents | Available |
| [samples](https://github.com/cap2UI5/samples) | The abap2UI5 samples as cap2UI5 apps, translated line by line from their ABAP originals | Available |
| [samples-stack](https://github.com/cap2UI5/samples-stack) | Apps that read an OData service and call a function module in an SAP system - mocked until one is configured | In work |
| [docs](https://github.com/cap2UI5/docs) | The documentation: quickstart, guide, API and the way from an ABAP app to a cap2UI5 app | Available |

## What they have in common

- **It is abap2UI5.** The backend is abap2UI5's own code, transpiled to JavaScript: frontend,
  backend and protocol come from one release.
- **One npm package.** `npm add @cap2ui5/cds-plugin`, then `cds watch`. Apps, sessions and
  authorization are your CAP project's own.
- **MIT licence.** Free to use, also in commercial products.

## Contributing

Issues and pull requests are welcome in the repository of each project. `AGENTS.md` there says
how its code is built and tested.
