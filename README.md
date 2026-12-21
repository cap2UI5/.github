# Organization defaults

GitHub displays profile/README.md on the organization page. Shared community
files apply to repositories without local overrides. Use ROADMAP.md for
proposed milestones and link releases from the project that ships them.

Run `node scripts/metadata.mjs` to preview descriptions, homepages and
topic additions. A maintainer can pass `--apply` after review with GitHub
CLI access to repository settings. This preserves current topics and adds
missing contributor labels. Check the dry run before changing live metadata.
