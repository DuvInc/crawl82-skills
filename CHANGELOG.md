# Changelog

## 0.2.0 (2026-12-22)

- `crawl82-fix-seo` is found and used with the CLI alone. Before, agents that had the `crawl82` command and no
  MCP server looked for MCP tools, found none and worked by hand.
- It is shorter and says what does not change: how to get in, what to spend, how to work, how to report. Which
  tools to run on which pages now comes only from Crawl82's guides (`get_skill`), always up to date. The old
  playbooks page, a second copy of them, is gone.
- It starts from what the user asked: the whole path for an open request, one read for one question, nothing for a
  small edit already spelled out.
- One question asked of hundreds of pages in one run (`ask_pages`), a price accepted in advance within the user's
  budget (`accept_quote`), long runs in the background.
- The table of operations is written from the published API contract (`npm run sync:tools`): 66 operations on MCP,
  the CLI and REST, where it listed 21.
- Checked with CLI 0.13.0.

## 0.1.0

- First release: two skills, `crawl82-manage-workspace` and `crawl82-fix-seo`.
- Claude plugin and portable OpenAI plugin manifests, individual skill ZIPs,
  a static skills catalog and SHA256SUMS, all generated and reproducible.
- Nothing is listed in a directory yet; see VALIDATION.md for what was verified.
