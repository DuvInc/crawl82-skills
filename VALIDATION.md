# Release validation

Only what was run is ticked. An unticked box means not done.

Version: 0.3.1. Verified on: 2026-12-28. Changes since 0.3.0: four more requests say which tool answers them.

## Automated checks

- [x] `npm run check` passes (generate, validate, tests, build): 17 tests.
- [x] `claude plugin validate . --strict` passes.
- [x] `npm run sync:tools -- --check`: the operations match the published API.
- [x] `route_traffic_to_money_pages`, `plan_page_links` and `ask_pages` run as the skill says, with the CLI, on a real
  site of 317 pages.
- [ ] `analyze_serp_gap` with `query` and `detect_cannibalization`: not run again for this release.

## Real agent runs

- [ ] Not run for this release.

## Model evals on mocks

- [ ] The cases of `evals/` were not run for this release.

## Installation and host limits

- [ ] Public install from the tag in an isolated project: see the release notes.
- [ ] ChatGPT portal scan and OAuth.
- [ ] Claude chat connector install and OAuth.

Not verified for this release: Codex, ChatGPT, Claude chat, REST.
