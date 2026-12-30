---
name: crawl82-full-audit
description: "Audit a whole website for SEO and AI search with Crawl82, the way a senior SEO runs it, then fix it. Says which tools to run, on which pages, in what order, and how to turn the results into a ranked list of causes. Use for an audit and for any open request about a site: \"improve my SEO\", \"what should I fix\", \"what is wrong with my site\". Not for pages the person names (crawl82-page-review) or a fall in traffic (crawl82-traffic-drop)."
license: MIT
---

# Audit a whole site

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

Goal: every problem the tools find, ranked by the clicks at stake, each with its pages, its evidence and the fix. The issue list and `get_brief` are a technical checkup, not an audit: growth, drops, content and AI answers come from the tools below. Run every step before you answer; do not stop to ask between steps unless the spending rule says so.

Two habits separate a review a person pays for from a list of warnings:

- **Keep notes.** After each tool, write what it found, with the pages, before you run the next one (a file, or a line in your answer). A finding left in a tool's answer twenty steps back never reaches the report.
- **Follow what surprises you.** A tool says what; the cause is one read further. "The slow pages are all one template, which waits for a stock service" is worth more than "30 slow pages".

## 1. Read what is free

1. `get_site_overview`: last crawl, Search Console clicks against the 28 days before.
2. `list_issues`: every control that found something. `places` says which pages and what was found: several groups under one control are often several causes. `most_linked` are the finding's most linked pages: a fault on the pricing page or a dead link on 40 pages comes before the same fault on an old post. `not_checked` says what the crawl did not read or look for: open three pages of each family it names (title, H1, language, status) before you call the audit complete, and write what was not looked for as unknown, never as clean. Keep the whole list: go down it one control at a time when you write the answer. `list_issue_urls` only for one you cannot explain ([findings](references/findings.md)).
3. `get_brief`: the technical fixes already ranked.
4. `get_site_identity`: money pages, audience, competitors.

## 2. Get the plan (free) and run all of it

`plan_review` with goal `full_review`: the tools worth running on this site, each on pages already chosen, in order and priced. Run every step with `run_recipe` as given. The plan made the dry runs: send none of your own, except for a step with `confirm_required` (ask the person, wait for the yes, then run it with its dry run's `expected_revision` and `max_credits`).

It covers `generate_site_identity` when the card is empty (saved only with `sites:write`; without it the card stays a draft: say so), `check_js_visibility`, `audit_page_speed`, `plan_structured_data`, `audit_vertical_seo`, `audit_indexation_health`, `diagnose_traffic_drop`, `find_broken_backlinks`, `diagnose_ctr_gap`, `build_focus_page_plan`, `analyze_serp_gap`, `detect_cannibalization`, `find_zombie_pages`, `detect_duplicates`, `audit_content_proof`, `audit_content_quality`, `discover_new_page_opportunities`, `route_traffic_to_money_pages`, `audit_anchor_quality`, `check_ai_citations` and `build_llms_txt`. What the site has no data for is under `skipped`, with the reason.

It starts with `read`: the start of the text of the home page, the menu and footer pages, the money pages and one page per template. Read them all before the first tool, one against the others. Look for a price, a delay, a policy, an address or a promise that changes from one page to another; a page that says its product is gone or its offer is over; a title that promises what the page does not hold. They cost the site more trust than a missing tag, and no control reports them. On a site too large to read whole, `ask_pages` with `compare: true` does it, up to 1,000 pages a run (the `crawl82-ask-pages` skill, "Pages that contradict each other"): propose it with its price.

Without Search Console, one tool alone cannot run: `diagnose_traffic_drop`. Run all the others. `detect_cannibalization` and `find_zombie_pages` compare the pages themselves, `diagnose_ctr_gap`, `audit_keyword_angle` and `analyze_serp_gap` need the search given as `query`, and `audit_indexation_health` says what the site allows.

Without Search Console, also call `data_domain_pages` on the site with `limit: 200` (8 credits): the pages Google sends visits to, estimated, never a count of clicks.

## 3. Follow the leads

Each result points at the next question. Take the ones this site raises, most clicks or most pages first; most are free reads.

| What you see | What to look at next |
| --- | --- |
| Pages kept out of Google (noindex, canonical, robots.txt) | Is it wanted? Which template or header sets it, and does the site link to these pages or list them in its sitemap? Two signals that disagree are the finding. |
| Orphan or deep pages | How a reader reaches them: a list drawn by JavaScript, a chain of "next" links, a hub that does not exist. Name the list to fix as well as the pages. |
| Slow or heavy pages | Which template, and what they load that the fast ones do not (`audit_page_speed` on one of each). |
| Pages that read alike, or compete | Open both. The same question: name the one to keep and the one to merge. Two questions: say what each should own. |
| Structured data | Compare it with what the page shows: a price, a stock, a date, a rating that differ are worse than none. |
| Pages with links or impressions and few clicks | `score_business_fit` on them, `audit_keyword_angle` on the ones that matter, `plan_page_links` to send their readers to the pages that sell. |
| A competitor named by the AI answers or above you in Google | `snapshot_authority`, `find_link_gap`, and `data_domain_pages` on them: what they publish that this site does not. |
| Weak texts on the pages judged | More pages of the same kind, 20 to 50 at a time (`audit_content_quality`; [choosing-pages](references/choosing-pages.md) says which). |
| A tool that found nothing | What did it read? A tool that skipped the pages (kept out of Google, no Search Console) has not cleared them: say so. |

## 4. Check before you write

Open one page per finding you put at the top (`get_page`, or a fetch of the live page): the report is wrong if the page says otherwise. Never write that something is clean unless a tool or a read showed it on every page concerned.

## 5. Write the answer

Group by root cause, not by tool, and leave none out: a finding you drop is a finding the person never sees. Go down `list_issues` one control at a time, high then medium, then the low ones that have `places` (small faults the site repeats: one line each, last), and give each a line or a reason to leave it. One control with several groups of pages gets one line per cause. The top 5 to 10 in detail: what is wrong, the pages, the number at stake (clicks, impressions, position), where the fault is (a template, a header, a file), the fix in one sentence, how to check it. Every other finding in one line each. End with what you spent and what you did not run, and why.

Name the pages. Up to ten: all of them. More: the pattern, how many, and three examples (`places` gives them, with `all` for a small group). "60 thin pages" is a number; "the 60 `/recipes/*` pages imported in May, such as ..." is a job someone can do. One line per tool you ran: compare your notes with the report before you send it.

An action changes the site. Connecting Search Console, a new crawl or a check to run is not one of the actions: put what you could not see in one line after them, with what it would tell.

Say how many pages a problem touches, never how many problems there are as a score.

Budget: on a site of a few hundred pages, 60 to 120 credits.

## 6. Then fix

The person wants a better site, not a report. When you have their code and they asked to improve the site, start on a branch with the first item and go down the list; when they asked what is wrong, offer to. Either way: one cause at a time, the template before the pages, then the `crawl82-ship-and-verify` skill. When you do not, hand over each item as a task: the file or template, the change, the check. Come back after the next crawl: what is fixed shows as verified, and the next plan starts further.
