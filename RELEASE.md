# Stable channel

Check out the repositories as siblings named .github, core (cap2UI5),
docs, samples, samples-stack and cap2UI5.github.io. Run from .github.

1. Copy stable.json outside the checkouts. Edit proposed versions and
   the 40-character core reference. Run `node scripts/release.mjs /tmp/next.json`
   to inspect affected files. Version substitutions are limited to listed
   files. Review each diff, especially historical references and peer ranges.
2. On clean, current main branches append `--prs` to create draft PRs.
   This performs no tagging, merging or publication. For a new core commit,
   prepare the core PR first and refresh the reference in dependent drafts
   after merge. Keep historical versions and upgrade guidance intact.
3. Verify tests, changelogs and the compatibility matrix. Confirm trusted
   publisher settings in npm for the actual repository and workflow
   (release.yml for core packages and samples, create.yml for the generator).
   Verify the tag, tarball integrity and provenance link for each package.
   Missing attestations require manual review. Keep npm credentials out of CI.
4. After publication run `node scripts/release.mjs` to check npm latest,
   peer ranges and runtime. Reconcile all dependent PRs before switching
   stable. After Pages deployment run `node scripts/smoke.mjs`. An optional
   base URL permits a combined local rehearsal.
5. The website index owns shared navigation and portal assets. Run
   `node scripts/portal.mjs --write` to update the gallery copies and review
   those changes in samples. The default check is read-only. Cross-site
   checks run daily and on manual dispatch. For rollback restore the
   previous reviewed pins and rerun checks before moving any dist-tag.
