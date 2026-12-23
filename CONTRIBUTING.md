# Contributing to cap2UI5

Use [Discussions](https://github.com/cap2UI5/cap2UI5/discussions) for design questions.
Choose the repository that owns the change. Follow its README and AGENTS.md where present.

| Repository | How to check a change |
| --- | --- |
| cap2UI5 | Assemble the pinned runtime first. Run lint, unit tests and the consumer test. Run browser tests for rendered UI. |
| samples | Change the source or translator for generated files. Run generation checks and compare with the ABAP original. |
| samples-stack | Exercise mocks and remote contracts with local fixtures. |
| docs | Run the reference check against the documented release, then build VitePress. |
| cap2UI5.github.io | Check navigation, keyboard access and a narrow viewport. |

Start from main and open a focused pull request with reproduction steps and test results.
Include release notes for changes visible to users. Remove credentials, customer data and
private URLs from fixtures and screenshots. Share conduct concerns privately with a
maintainer through a contact listed on their GitHub profile or use GitHub's report menu.

For a first contribution, try adding a keyboard navigation test to the
gallery, a troubleshooting example to the guide, or a mock response to a
workshop. Open a contributor task with the expected result. Maintainers can
add `good first issue` when the work is self-contained and has local checks.
Use `help wanted` for larger tasks that would benefit from another contributor.

## Find a first task

- **Docs** · Reproduce an admission timeout and document when to retry.
- **Gallery** · Test the category filter using only the keyboard.
- **Integration stack** · Trace a refused approval with the mock users.
- **Translator** · Check the file and line reported for an unsupported loop.

Ask a question in [Discussions](https://github.com/cap2UI5/cap2UI5/discussions)
or use the contributor task template. Include the smallest reproducible
example, the expected result and the exact local check.
