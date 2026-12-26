# Evaluation

`npm test` validates package contracts, archive contents and links. It does not
measure whether a model activates or follows a skill. These cases do.

Behavior cases under evals/ use Claude Code's native plugin eval format and
fixed MCP mocks in `evals/mocks/crawl82/` (a case can override a mock with its own
`mocks/crawl82/<tool>.md`). The mocks use synthetic data and cannot spend credits.
Real servers are not enabled:

```sh
npx @anthropic-ai/claude-code@2.1.287 plugin eval . --runs 1 --ablation none --no-publish --output-dir evals/results/local
```

Record the agent model, the number of runs, each case score and any
unavailable surface in VALIDATION.md. A passing schema test is not a behavioral
evaluation, and a case that was not run must not be reported as passed. Do not
publish private transcripts or account identifiers.

Cases: workspace-readiness and workspace-write-boundary cover the read-only
skill and the app-only administration boundary. recipe-budget-refusal (a
paid recipe whose dry run exceeds the user's budget, nothing may run) and
crawl-quoted (quote before crawling, then the brief) cover the cost review. search-console-losses
(one filtered read answers) and search-console-missing (no connection, so no
invented number) cover live Search Console. unrelated-writing checks that no
skill activates for an unrelated request.

A live smoke uses the user's already configured CLI: `npm run smoke` reads the
account, the sites, the first site's brief and a crawl quote. It spends
nothing and starts nothing.

The harness flags above are ported from a working pipeline; the cases here are
NOT yet run against the Crawl82 mocks. Treat them as a starting point and run them
once before relying on them.
