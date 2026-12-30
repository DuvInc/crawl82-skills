# Changelog

## 0.4.0 (2026-12-30)

- One skill per job, eleven in all, instead of one large skill that opened guides. Your agent picks the right one from
  what you ask. In our lab the same agent reported 81% of the planted problems, against 52% with 0.3.2 (15 sessions each).
- `crawl82-fix-seo` is gone: `crawl82-full-audit` and nine others do its work. Reinstall with
  `npx skills add DuvInc/crawl82-skills`, or update the plugin.
- New: `crawl82-ask-pages` (one question to hundreds of pages, pages that contradict each other) and
  `crawl82-search-data` (keywords, rivals, backlinks, Search Console numbers).
- Nothing is loaded at run time any more: every instruction is a file of the package.
- One MCP address, `https://mcp.crawl82.com/mcp`.

## 0.3.2 (2026-12-28)

- `crawl82-fix-seo`: pages that contradict each other are found by `ask_pages` with `compare: true`. It reads every page,
  compares them and answers with the contradictions alone.

## 0.3.1 (2026-12-28)

- `crawl82-fix-seo` says which tool answers four more requests: pages that contradict each other, what the pages ranked
  above yours say that yours does not, the exact links to add toward the pages that sell, pages that compete for one
  search.

## 0.3.0 (2026-12-26)

- `crawl82-fix-seo` reads Search Console live with `query_search_performance` (`crawl82 search-performance`): by page,
  search, country, device or day, filtered, against the period before.
- Topics have one name everywhere: `get_topic_report` and `crawl82 topics get`.
- Needs CLI 0.15.0.

## 0.2.1 (2026-12-25)

- `crawl82-fix-seo` reads who ranks for a keyword before it gives that keyword to a page: a search volume does not say
  which kind of page Google shows.

## 0.2.0 (2026-12-22)

- `crawl82-fix-seo` works with the MCP server or with the `crawl82` command alone, whichever your agent has.
- Shorter, and always up to date: how to get in, spend, work and report. Which tools to run on which pages comes from
  Crawl82's live guides.
- It starts from what the user asked: the whole path for an open request, one read for one question, nothing for a
  small edit already spelled out.
- One question asked of hundreds of pages in one run (`ask_pages`), a price accepted in advance within the user's
  budget (`accept_quote`), long runs in the background.
- The table of operations is written from the published API contract (`npm run sync:tools`): 66 operations on MCP,
  the CLI and REST.
- Checked with CLI 0.13.0.

## 0.1.0

- First release: two skills, `crawl82-manage-workspace` and `crawl82-fix-seo`.
- Claude plugin and portable OpenAI plugin manifests, individual skill ZIPs,
  a static skills catalog and SHA256SUMS, all generated and reproducible.
- Nothing is listed in a directory yet; see VALIDATION.md for what was verified.
