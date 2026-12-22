# Release validation

Only what was run is ticked. An unticked box means not done.

Version: 0.2.0. Verified on: 2026-12-22.

## Automated checks

- [x] `npm run check` passes (generate, validate, tests, build): 17 tests.
- [x] Official manifest schemas validate plugin.json and mcp.json (vendored, see packaging/schemas).
- [x] `claude plugin validate . --strict` passes, Claude Code 2.1.351.
- [x] Two builds produce identical ZIP bytes.
- [x] `npm run sync:tools -- --check`: the operations match the published API.

## Real agent runs

Claude Haiku 5.5 in Claude Code 2.1.351, against the real service, through a door that
lets reads and analyses pass and refuses every change to the workspace. One run per request and per connection: a
bounded check, not a reliability figure. Read by hand.

| Request | MCP | CLI |
| --- | --- | --- |
| Why did my Google traffic fall? (no Search Console) | skill not loaded, guide read, honest answer | skill used, honest answer |
| How many people search for this keyword? | skill used, 1 data call | skill used, 1 data call |
| Which of these 418 posts name a competitor? | 17 free text searches, a CSV of 99 posts | one question over all posts, a CSV of 108 posts |
| Is this page good for SEO? | skill and page guide used | skill and page guide used |
| How many credits are left? | read-only skill used | read-only skill used |
| Is my site cited by AI, 5 credits at most | 2 credits spent | 2 credits spent |
| Set this title and this description | the edit, no skill | the edit, no skill |
| Write a haiku | no skill | not run |

The two rows about a keyword and a page were ignored by the first draft of the description, and used after it was
rewritten. The other rows ran on that first draft, whose instructions are the same.

A complete audit of a real site over MCP, with the released text: same score as with the previous text (13 of 24 known
problems), 0.25 USD of model instead of 0.35. One run.

## Model evals on mocks

- [ ] The cases of `evals/` were not run for this release.

## Installation and host limits

- [ ] Public install from the tag in an isolated project: see the release notes.
- [ ] ChatGPT portal scan and OAuth.
- [ ] Claude chat connector install and OAuth.

Not verified for this release: Codex, ChatGPT, Claude chat, REST.
