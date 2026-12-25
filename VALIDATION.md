# Release validation

Only what was run is ticked. An unticked box means not done.

Version: 0.2.1. Verified on: 2026-12-25. One change since 0.2.0: read who ranks for a keyword before giving it to a page.

## Automated checks

- [x] `npm run check` passes (generate, validate, tests, build): 17 tests.
- [x] Official manifest schemas validate plugin.json and mcp.json (vendored, see packaging/schemas).
- [x] `claude plugin validate . --strict` passes, Claude Code 2.1.358.
- [x] Two builds produce identical ZIP bytes.
- [x] `npm run sync:tools -- --check`: the operations match the published API.
- [x] The service it calls: the live `choosing-pages` guide holds the same rule, and `audit_keyword_angle` refused a
  keyword whose results are guides for a product page.

## Real agent runs

- [ ] Not run again for this release. The runs of 0.2.0 are in that tag's copy of this file.

## Model evals on mocks

- [ ] The cases of `evals/` were not run for this release.

## Installation and host limits

- [ ] Public install from the tag in an isolated project: see the release notes.
- [ ] ChatGPT portal scan and OAuth.
- [ ] Claude chat connector install and OAuth.

Not verified for this release: Codex, ChatGPT, Claude chat, REST.
