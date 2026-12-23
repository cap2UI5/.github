# Organization defaults

GitHub displays profile/README.md on the organization page. Shared community
files apply to repositories without local overrides. Use ROADMAP.md for
proposed milestones and link releases from the project that ships them.

Run `node scripts/metadata.mjs` to preview descriptions, homepages and
topic additions. A maintainer can pass `--apply` after review with GitHub
CLI access to repository settings. This preserves current topics and adds
missing contributor labels. Check the dry run before changing live metadata.

Preview the milestone and first-issue backlog with `node scripts/community.mjs`.
After reviewing the labels, run it with `--apply` to create missing milestones,
issues and a shared GitHub Project. This needs issue and project write access.
Review visibility and contents before making a new project public.
