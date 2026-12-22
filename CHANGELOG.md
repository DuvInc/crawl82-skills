# Changelog

## Unreleased

- `crawl82-fix-seo` says that the `crawl82` command is a way in, as good as MCP. With the CLI alone, three
  test agents of three looked for MCP tools, found none and did the audit by hand.
- `crawl82-fix-seo` puts one question to hundreds of pages in one run (`ask_pages`), accepts a price in
  advance within the user's budget (`accept_quote`), and names the CLI for large results. Verified with CLI 0.13.0.
- `crawl82-fix-seo` starts from what the user asked (an open request, a goal, one question, an audit they
  already have) and says how to go all the way: read the key pages, keep notes, follow a surprise to its
  cause, name the pages, doubt an all-clear.
- `crawl82-fix-seo` reads Crawl82's guides (`get_skill`), follows the server's spending rule,
  never takes a revision from an error as the user's yes, and points to `plan_review` for one goal.
- `crawl82-fix-seo` says when to call the `data_*` tools: facts about any keyword, prompt or domain.
- The agent setup prompt is synced from the docs.

## 0.1.0

- First release: two skills, `crawl82-manage-workspace` and `crawl82-fix-seo`.
- Claude plugin and portable OpenAI plugin manifests, individual skill ZIPs,
  a static skills catalog and SHA256SUMS, all generated and reproducible.
- Nothing is listed in a directory yet; see VALIDATION.md for what was verified.
