---
name: crawl82-page-review
description: "Check and improve one page, or a few, with Crawl82: what Google and AI crawlers see, speed, structured data, the search the page ranks for, its text against the pages above it, its links. Use as soon as the person names a page, a URL or a kind of page: \"check my pricing page\", \"is this page good for SEO\", \"anything to fix on my product pages\", \"what do the pages above mine say\". Not for the whole site (crawl82-full-audit)."
license: MIT
---

# Review given pages

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

1. Free: find the pages (`query_pages` or `search_site_text`), then `get_page` for each: status, title, links, Search Console query, position, clicks. Same template for several pages (all template pages, all integrations): review one or two and fix the template. One question about many different pages (every title, every price mention): `ask_pages` (the `crawl82-ask-pages` skill).
2. `get_site_identity` (empty: `generate_site_identity`, typically 7 credits), which the judging tools need.
3. Run on the pages, batched in one run per tool:
   - `check_js_visibility`: what crawlers without JavaScript see. Pricing and product pages first.
   - `audit_page_speed`: Core Web Vitals and the element that slows the page.
   - `diagnose_ctr_gap` when the page has impressions on page 1; `build_focus_page_plan` and `analyze_serp_gap` when it sits on page 2, or whenever the person names the search to win (pass it as `query`: no Search Console needed). `analyze_serp_gap` reads the pages Google ranks and says what yours lacks: do not download and compare them by hand.
   - `audit_content_quality`, and `audit_keyword_angle` when the page ranks but its CTR is low, or with `query` before you propose a new keyword for its title (the `crawl82-search-data` skill, "Choose the keyword a page aims at").
   - Free: `get_schema_plan` for the structured data the page type should carry.
   - `plan_page_links` for the links it should get and give: the sentence of each page and the words to link.
4. Report per page (or per template): what is wrong with its evidence, the fix, and how to check it.

Typical total: 5 to 20 credits for a few pages. A run whose dry run answers `confirm_required` waits for the person's yes; the others need none.
