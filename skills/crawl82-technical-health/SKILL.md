---
name: crawl82-technical-health
description: "Find and fix the technical SEO of a website with Crawl82, one fix per template: crawl errors, broken links, redirects, indexing, JavaScript rendering, speed, structured data. Use for a technical audit, pages Google does not index, before a launch, a migration or a merge, or when the person asks about errors, Core Web Vitals or schema. Not for a complete review with content and links (crawl82-full-audit)."
license: MIT
---

# Fix technical health

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

1. Free: `list_issues` (each control with the templates it is on and what was found there), `get_brief` (the ranked fixes), then `list_issue_urls` for a control you cannot explain ([findings](references/findings.md)). One template fix clears hundreds of findings.
2. Free: `get_schema_plan` (structured data per template), and `plan_review` with goal `technical`: the steps below with their pages chosen and priced. Run them as given, without a dry run.
3. `check_js_visibility` (up to 8 URLs a run) and `audit_page_speed` (up to 6 URLs a run) on the list pages whose HTML holds no item, then one page per template ([choosing-pages](references/choosing-pages.md)), 1 credit a page or so. More templates than that: a second run, or the templates with the most pages.
4. `audit_indexation_health` (2 credits), `plan_structured_data` (1), `audit_vertical_seo` (1).
5. The person can export server or CDN logs: `audit_bot_logs` says which search and AI bots really come, and which errors they hit.
6. Before a migration: `check_redirect_map` with the old and new URLs; before merging a PR: `check_preview_url` on the preview.

Report per template: what fails, how many pages, the fix in the template, how to check (the next crawl verifies the actions).
