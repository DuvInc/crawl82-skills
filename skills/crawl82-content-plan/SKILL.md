---
name: crawl82-content-plan
description: "Decide what a website should write next, and which weak pages to improve, merge, hide or delete, from measured search demand with Crawl82. Ends with the brief of the next page. Use for a content plan, article ideas, thin, old or useless pages, or pages that compete for one search. Not to look up one keyword (crawl82-search-data)."
license: MIT
---

# Plan content: what to write, merge or remove

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

1. Free: `get_site_identity` (empty: `generate_site_identity`, typically 7 credits), `get_topic_report` content_cleanup and new_pages.
2. `discover_new_page_opportunities` (typically 12 credits): topics with measured demand the site does not answer, against Search Console and live results.
3. `find_zombie_pages` (1 credit) and `detect_duplicates` (1 credit): pages to merge, noindex or delete. Their backlinks and clicks are checked so nothing valuable is pruned.
4. `detect_cannibalization` (1 credit): pages to merge before writing more on the same query.
5. `audit_content_quality` on the 20 to 50 pages with the most clicks (typically 4 a batch): which ones to rewrite.
6. An idea of yours, not from the tool: check who ranks first (the `crawl82-search-data` skill, "Choose the keyword a page aims at"), it says the kind of page to write or that a page you have should own it.
7. For the top 1 to 3 ideas: `build_page_brief` (typically 3 credits each), then `plan_page_links` with the draft so the new page gets links on day one.

Report: the new pages ranked by demand, the pages to merge or remove with the redirect for each, the pages to rewrite, and the first brief.
