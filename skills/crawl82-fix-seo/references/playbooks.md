# Recipe playbooks by goal

`get_brief` surfaces technical crawl issues. The highest-leverage SEO and AI-search wins
(real search demand, live SERP gaps, CTR gaps, cannibalization, broken backlinks, and AI
citations) come from Crawl82's recipes and full audits, because they join Search Console,
live search results, backlink indexes, and AI search engines that a coding agent cannot
observe from the repository alone.

Every live recipe run spends at least 1 credit and requires `recipes:run`. Pick the
playbook that matches what the user is trying to do, call `run_recipe` with `dry_run: true`
(always free) on its recipes, and ask for approval **once for the whole pack** with the
combined typical and maximum credit estimate against the workspace balance. Fresh cached
results open for 0 credits (`max_credits: 0`).

## Playbooks

| User goal | Recipes / tools to chain in order | Needs | Why Crawl82 is needed |
| --- | --- | --- | --- |
| **Full SEO & GEO audit** (new site or quarterly review) | `quote_audit` -> user approval -> `start_audit` -> `get_audit` -> `read_audit_file` (or `crawl82 audit pull`) | `recipes:run` (`sites:write` to save drafted identity) | Runs every relevant tool on the last crawl and produces verified work orders per root cause. |
| **Quick traffic wins** (underperforming pages on page 1 or 2) | Page 1 with fewer clicks than its position should get: `diagnose_ctr_gap`. Page 2: `build_focus_page_plan` + `analyze_serp_gap`. Pages competing for one query: `detect_cannibalization` | Search Console, `recipes:run` | Joins Search Console impressions/clicks with live SERPs and competitor outlines. |
| **What to write next** (content roadmap) | `generate_site_identity` (if missing) -> `discover_new_page_opportunities` -> `build_page_brief` -> `plan_page_links` | `recipes:run` (Search Console improves ideas) | Measures real Google search volume, seasonality, and Search Console gaps instead of guessing topics. |
| **Traffic drop recovery** | `diagnose_traffic_drop` + `audit_indexation_health` + `find_broken_backlinks` | Search Console, `recipes:run` | Separates seasonality from real regressions, checks live HTTP status (410 vs 404), and finds broken backlinked URLs across up to 1,000 linked pages. |
| **AI search visibility (GEO)** | `check_ai_citations` + `check_js_visibility` + `build_llms_txt` | `recipes:run` | Queries Google AI Overview, ChatGPT, Gemini, and Perplexity repeatedly and checks what non-JS AI bots actually see. |
| **Content cleanup & internal authority** | `find_zombie_pages` + `detect_duplicates` + `audit_content_quality` + `route_traffic_to_money_pages` | `recipes:run` (Search Console for traffic) | Combines traffic, backlinks, and the full internal link graph so valuable pages are never pruned by mistake. |
| **Before & after shipping an SEO PR** | Before merge: `plan_page_links`, `check_preview_url`, `check_redirect_map` (for merges/migrations). After deploy: `notify_search_engines` (IndexNow) + `verify_fix_impact` | `recipes:run`; `sites:write` for `notify_search_engines` and `verify_fix_impact` (`change_summary`) | Catches regressions before merge, alerts IndexNow engines right after deploy, and measures click lift afterwards. |

## Working with recipe outputs

- **Treat Crawl82 outputs as evidence, not blind orders.** Verify flagged pages against the user's code and product rules (for example, an intentional `410` or a product constraint) before editing.
- **Quote once, run cleanly.** Run `dry_run: true` for every paid recipe in the playbook, show one combined table (`recipe`, `typical`, `max`, `total vs balance`), and run them after one approval.
- **Pass `expected_revision` and `max_credits` from the dry run** when `confirm_required` is true (runs over 20 credits).
- **Do not stop at `get_brief`** when the user asks to grow traffic, investigate a drop, plan content, or improve AI citations: proactively propose the matching playbook above.
