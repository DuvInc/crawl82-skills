# Release validation

Only what was run is ticked. An unticked box means not done.

Version: 0.3.0. Verified on: 2026-12-26. Changes since 0.2.1: live Search Console reads, topic names, CLI 0.15.0.

## Automated checks

- [x] `npm run check` passes (generate, validate, tests, build): 17 tests.
- [x] Official manifest schemas validate plugin.json and mcp.json (vendored, see packaging/schemas).
- [x] `claude plugin validate . --strict` passes, Claude Code 2.1.358.
- [x] Two builds produce identical ZIP bytes.
- [x] `npm run sync:tools -- --check`: the operations match the published API.
- [x] The two `crawl82 search-performance` commands of `crawl82-fix-seo`, run as written with CLI 0.15.0 installed from
  npm, on a site with Search Console: exit 0. The same conditions over MCP gave the same totals.
- [x] A site without Search Console: a clear refusal that says where to connect it.
- [x] `npm run smoke` with CLI 0.15.0, and the read-only commands of `crawl82-manage-workspace`.

## Real agent runs

- [ ] Not run again for this release. The runs of 0.2.0 are in that tag's copy of this file.

## Model evals on mocks

- [ ] The cases of `evals/` were not run for this release, the two new Search Console cases included.

## Installation and host limits

- [ ] Public install from the tag in an isolated project: see the release notes.
- [ ] ChatGPT portal scan and OAuth.
- [ ] Claude chat connector install and OAuth.

Not verified for this release: Codex, ChatGPT, Claude chat, REST.
