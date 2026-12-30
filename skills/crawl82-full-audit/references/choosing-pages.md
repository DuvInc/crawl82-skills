# Choose the pages a tool runs on

A page tool on the home page alone answers little; on every page it wastes credits. Pick by evidence with free reads (`query_crawl_sql`; `describe_crawl_schema` lists the columns).

| Tool | Pages | Query |
| --- | --- | --- |
| `check_js_visibility` (up to 8 URLs a run), `audit_page_speed` (up to 6 URLs a run) | home, pricing, then one page per template, the largest templates first | `SELECT struct_sig, count(*) AS n, min(url) AS url FROM pages WHERE internal = 1 AND type = 'html' AND status = 200 AND indexable = 1 AND struct_sig IS NOT NULL GROUP BY struct_sig ORDER BY n DESC LIMIT 15` |
| `diagnose_ctr_gap` (up to 10 URLs a run) | page 1, most impressions | `SELECT url, impressions, clicks, ctr, round(position, 1) AS pos FROM gsc_pages WHERE position <= 10 ORDER BY impressions DESC LIMIT 10` |
| `build_focus_page_plan` (one page a run: `url`, and `query`), `analyze_serp_gap` (up to 10 pages a run: `pages`, each with its search) | the page and search the person names (`query`, no Search Console needed), else page 2, most impressions; without Search Console, pages at positions 4 to 20 in `data_domain_keywords` | `SELECT url, impressions, round(position, 1) AS pos FROM gsc_pages WHERE position > 10 AND position <= 20 ORDER BY impressions DESC LIMIT 3` |
| `audit_keyword_angle` (up to 5 URLs a run) | pages whose CTR stays low after diagnose_ctr_gap, and any page you are about to aim at a keyword (`pages`, each with its keyword) | the diagnose_ctr_gap list, or your own plan |
| `audit_content_quality`, `score_business_fit` | money pages, then the pages with the most clicks | identity card, then `SELECT url, clicks FROM gsc_pages ORDER BY clicks DESC LIMIT 50` |
| `ask_pages` (your own question, up to 1,000 URLs a run) | every page the question is about: a section by `url_pattern`, a list by `urls`, the site by `all_urls` | none: it reads them |
| `plan_page_links` (up to 50 URLs a run) | the pages that need links: money pages, a page-2 page, a new draft | from the rows above |
| `notify_search_engines`, `verify_fix_impact` | the pages you changed | your diff |

Pages with few links to them: `SELECT url, unique_inlinks, link_score FROM pages WHERE internal = 1 AND indexable = 1 ORDER BY link_score ASC LIMIT 20`.

Site-wide tools (`detect_cannibalization`, `find_zombie_pages`, `diagnose_traffic_drop`, `route_traffic_to_money_pages`, `find_broken_backlinks`) pick their own pages: run them without URLs. `all_urls` suits a site under 100 pages; on a larger one, batch the pages that matter.
