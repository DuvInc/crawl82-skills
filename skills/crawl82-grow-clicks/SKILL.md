---
name: crawl82-grow-clicks
description: "Win more clicks from Google with Crawl82: pages on page 1 that few people click, pages one push from page 1, pages that compete for one search, internal links to add toward the pages that sell. Use when the person wants more traffic, more clicks, better rankings or quick wins, asks which pages to improve or write, or where to add links. Not for a sudden fall (crawl82-traffic-drop)."
license: MIT
---

# Win more clicks

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

Search Console gives the best evidence (`get_site_overview` says if it is connected). Without it, take the second path below.

1. Free: pick pages ([choosing-pages](references/choosing-pages.md)): up to 10 page-1 pages with the most impressions, up to 3 page-2 pages.
2. `diagnose_ctr_gap` (up to 10 URLs a run) on the page-1 pages in one batched run (typically 5 for 10 pages). Only `routed: analyse` with `worth_it: true` get new titles; `ranking_not_ctr` goes to step 3.
3. `analyze_serp_gap` on the page-2 pages, all in one run: `pages`, each with its search (typically 5 credits a page): what the pages above cover that yours lack, and where it goes. Write the change from it ("Write the change" below). `build_focus_page_plan` (typically 4 credits) gives the whole plan of the one page that matters most.
4. `detect_cannibalization` (1 credit): two pages on one query hold each other back. The fix is usually a merge and a 301.
5. Links: `route_traffic_to_money_pages` (1 credit) says which pages sell and which popular pages never link to them. Then `plan_page_links` on the pages that sell, in one batch (`urls`): for each link, the page, the sentence and the words to turn into a link, those already linked left out. `pins_questioned` means the identity card names wrong pages: correct it first. New links use one wording per page: `define_official_anchors` sets it.
6. Pages to write: `discover_new_page_opportunities` (typically 12 credits); pages to cut: `find_zombie_pages` (1 credit).

## Without Search Console

Say so once, then work from Google's side:

1. `data_domain_keywords` on the site's own domain: its searches, positions and pages (the dry run gives the price; `limit` lowers it). Keep the searches at positions 4 to 20 that a customer would type.
2. `data_serp`, up to 10 searches a call: the position today, and who ranks above.
3. `analyze_serp_gap` on the pages you keep, in one run: `pages: [{url, query}, ...]`, up to 10 (typically 5 credits a page; `max_credits` stops it at your budget). It is where the change to a page's text comes from.
4. Steps 4 and 5 above. `plan_page_links` takes all the pages in one run too.

## Write the change

`analyze_serp_gap` says what to talk about and where. The words are yours, and they are what makes the page better than the others.

- Start from `search_need`: what the person who types the search wants, and whether the page says it `early`. When it does not, that answer near the top is the change.
- Then the first one to three `missing_sections`. `our_section` is the part to expand, `place_after` the heading a new part follows, `cover` the points it needs. `possibly_present: true`: read the page first, it may say it in other words.
- Answer the person on their subject. The product comes in only where it is part of the answer: a pitch in a page on something else makes it worse.
- Every fact comes from the site (the page, its `on_your_site` pages with `get_page`) or from the person: numbers, limits and experience a competitor could not sign. What you cannot find, ask or leave out.
- Give the passage itself, with its heading and the sentence it follows or replaces, not advice.
- `query_matches_page: false`: the page does not answer that search. Aim it at another one, or propose another page.
- A page at positions 4 to 20 with the search already in its title does not lack a title: the same words in another order win nothing. Change one only when it does not say what the search asks, or when `diagnose_ctr_gap` or `audit_keyword_angle` says so.

Report per page: the query, position, impressions, clicks now and expected, the change (title, description, sections, links), and how to check it in 2 to 4 weeks (`verify_fix_impact` after the deploy).

Typical total: 15 to 30 credits, plus 5 a page read against Google's results.
