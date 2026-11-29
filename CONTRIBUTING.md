# Contributing

Keep changes focused on a user outcome. The canonical skill instructions live in
`skills/*/SKILL.md`; shared connection guidance lives in `shared/*.md` and every
brand value lives in `packaging/config.json`. Run `npm run generate` to refresh
shared copies and host manifests, then `npm run check`. Never edit generated
references or host manifests by hand.

Use fictional fixtures. Do not include credentials, signed URLs, private site
contents, customer data or local account paths. Avoid hooks, permission
pre-approvals and unrelated product promotion.

A behavioral change needs a positive case and a relevant failure case under
`evals/`. Record actual model-eval results separately from structural checks.
Live tests are opt-in and have a measured credit ceiling.

Bump the version in package.json and regenerate before releasing, then add a
CHANGELOG entry. Packages must remain useful without UI; UI and host-specific
features belong to the host integration.

Adding a skill: create `skills/<name>/SKILL.md` with `name` and a `description`
that says when to use it and when not to, add `references/`, add the skill to
`packaging/config.json`, run `npm run generate`, add its cases under `evals/`.
