# Recipe playbooks by goal

`get_brief` surfaces technical crawl issues. The highest-leverage SEO and AI-search wins
(real search demand, live SERP gaps, CTR gaps, cannibalization, broken backlinks, and AI
citations) come from Crawl82's recipes and full audits, because they join Search Console,
live search results, backlink indexes, and AI search engines that a coding agent cannot
observe from the repository alone.

Every live recipe run spends at least 1 credit (most 1 to 6) and requires `recipes:run`. Pick the
playbook that matches what the user is trying to do, or better, read Crawl82's guide for it with
`get_skill` (it also says which pages each tool runs on). Once the user has asked for the job, runs of
20 credits or less go without confirmation: run them, then report what you spent. Ask once before a
run over 20 credits and before going past 100 credits in one request. Fresh cached results open for 0
credits (`max_credits: 0`).

## Playbooks

| User goal | Recipes / tools to chain in order | Needs | Why Crawl82 is needed |
| --- | --- | --- | --- |
| **Full SEO & GEO audit** (new site or quarterly review) | `get_skill` `full-audit`: free reads, the key pages read, pages picked by evidence, the site-wide tools, page tools on the picked pages, outside data, one answer by root cause | `recipes:run` (Search Console for the click data) | Runs the tools a senior SEO would, 60 to 120 credits on a few hundred pages. The built-in full audit (`quote_audit`, `start_audit`) is a larger single spend: only on the user's request. |
| **Quick traffic wins** (underperforming pages on page 1 or 2) | Page 1 with fewer clicks than its position should get: `diagnose_ctr_gap`. Page 2: `build_focus_page_plan` + `analyze_serp_gap`. Pages competing for one query: `detect_cannibalization` | Search Console, `recipes:run` | Joins Search Console impressions/clicks with live SERPs and competitor outlines. |
| **What to write next** (content roadmap) | `generate_site_identity` (if missing) -> `discover_new_page_opportunities` -> `build_page_brief` -> `plan_page_links` | `recipes:run` (Search Console improves ideas) | Measures real Google search volume, seasonality, and Search Console gaps instead of guessing topics. |
| **Traffic drop recovery** | `diagnose_traffic_drop` + `audit_indexation_health` + `find_broken_backlinks` | Search Console, `recipes:run` | Separates seasonality from real regressions, checks live HTTP status (410 vs 404), and finds broken backlinked URLs across up to 1,000 linked pages. |
| **AI search visibility (GEO)** | `check_ai_citations` + `check_js_visibility` + `build_llms_txt` | `recipes:run` | Queries Google AI Overview, ChatGPT, Gemini, and Perplexity repeatedly and checks what non-JS AI bots actually see. |
| **Content cleanup & internal authority** | `find_zombie_pages` + `detect_duplicates` + `audit_content_quality` + `route_traffic_to_money_pages` | `recipes:run` (Search Console for traffic) | Combines traffic, backlinks, and the full internal link graph so valuable pages are never pruned by mistake. |
| **The same question on many pages** (is each title clear, which posts name a price, what each page sells) | `ask_pages` with `question`, and `fields` for typed columns, on a list, a `url_pattern` or `all_urls` | `recipes:run` | Reads up to 1,000 crawled pages in one run and answers one row a page, with quotes copied from the page. Never download and read the pages one by one. |
| **Before & after shipping an SEO PR** | Before merge: `plan_page_links`, `check_preview_url`, `check_redirect_map` (for merges/migrations). After deploy: `notify_search_engines` (IndexNow) + `verify_fix_impact` | `recipes:run`; `sites:write` for `notify_search_engines` and `verify_fix_impact` (`change_summary`) | Catches regressions before merge, alerts IndexNow engines right after deploy, and measures click lift afterwards. |

## Working with recipe outputs

- **Treat Crawl82 outputs as evidence, not blind orders.** Verify flagged pages against the user's code and product rules (for example, an intentional `410` or a product constraint) before editing.
- **Run the whole playbook.** Each tool finds what the others miss. Use `dry_run: true` when you need the exact price or the matched pages; it is required only before a run over 20 credits.
- **Pass `expected_revision` and `max_credits` from the dry run** when `confirm_required` is true (runs over 20 credits).
- **A result is a lead.** Ask of each one: which template, since when, what do the good pages do that these do not? The answer is usually one free read away (`get_page`, `query_crawl_sql`, `list_issue_urls`).
- **Accept a price in advance only within what the user allowed.** When they gave a budget or already said yes, `accept_quote: true` with `max_credits` (CLI: `--yes --max-credits <n>`) runs without the second call. Otherwise ask.
- **Many pages, one run.** Pass every page at once (`urls`, `url_pattern`, `all_urls`) instead of one run a page. A long run goes to the background and returns a `run_id`: read it with `get_recipe_run`. With a terminal, the CLI waits for it and writes every row to a file: `crawl82 recipes run <site_id> ask_pages --url-pattern '/blog/**' --question "..." --yes > rows.json`.
- **Do not stop at `get_brief`** when the user asks to grow traffic, investigate a drop, plan content, or improve AI citations: run the matching playbook above.
