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

## Coordinate a release

Use **Coordinate release** on main. Protect the release environment with
reviewers. Supply a short-lived RELEASE_GITHUB_TOKEN scoped to the six repos
for writing contents and draft PRs, reading checks, rerunning Actions and updating
workflow pins. Never supply npm credentials. Configure npm Trusted Publishers
for each package in its owning repo and confirm the workflow file names above.
The generator needs its first publication separately.

Use the same inputs for each phase. Without a samples version the coordinator
proposes the next patch, preserving prior peer ranges and adding the new one.
Use an explicit version for a different scope. The phases are resumable at
review boundaries. Never repeat a successful tag operation.

1. Run plan. Review the proposed versions and affected files.
2. Run core. Review and merge the draft after CI.
3. Run tag-core. The green main commit gets a lightweight tag that starts
   release.yml. Wait for all three core packages to reach npm with provenance.
4. Run samples. Keep core main at its tag through the channel phase. Review
   the sample changes and merge after CI. Run tag-samples.
5. Run channel. This checks registry versions, peer ranges and attestations
   and runs the fresh consumer test before drafting dependent updates.
   Merge the stack, docs and website before the community manifest.
6. After Pages deploys, run finish with the released core version. The
   cross-repository check in the core tag workflow can fail while npm,
   docs and samples still point at different versions. Finish verifies
   the stable pins, portal and live sites first. It retries only a failed
   verify-published / compare job for this tag and waits for the result.
   A failed publication requires manual inspection.

Run the read-only plan locally with `node scripts/coordinate.mjs 0.12.0`.
An existing branch or tag is a stop condition. Inspect partially created
drafts before resuming. Never move a published tag.

The channel phase retrieves the postgres-load artifact from the successful
push CI for the exact core commit. The website validates all eight rows
before the coordinator includes load.json in its draft. The measured
runtime may be a candidate. The status page displays the measured version.
