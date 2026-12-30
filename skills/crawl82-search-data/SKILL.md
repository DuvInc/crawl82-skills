---
name: crawl82-search-data
description: "Answer one question about search with measured data from Crawl82: how many people search for a keyword, who ranks for it, which keyword a page should aim at, what a competitor ranks for, who links to a site, and what Search Console says about a page, a search, a country or a date. Use for keyword research, competitors, backlinks and \"how did this page do last month\". Not for a whole content plan (crawl82-content-plan)."
license: MIT
---

# Look up search data

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

Take the one read that answers, give the answer, then stop. Offer the next step in one line.

## Which tool answers

| The question | Tool |
| --- | --- |
| How many people search for these keywords | `data_keyword_metrics` |
| Other keywords on the topic | `data_keyword_suggestions`, or `data_autocomplete` for what Google's search box suggests |
| Who ranks for a search | `data_serp` |
| Which of these keywords belong on one page | `cluster_keywords_serp` |
| Who competes with a site | `data_competitors` |
| What a competitor ranks for, and with which pages | `data_domain_keywords`, `data_domain_pages` |
| Keywords the competitors have and the site does not | `data_keyword_gap` |
| How big a site is on Google | `data_domain_traffic` |
| Who links to a site or a page | `data_backlinks`; `find_link_gap` for sites that link to the competitors only |
| What people say about it on Reddit | `data_discussions` |
| What AI assistants answer to a question | `data_ai_answers` |
| The site's own clicks, impressions and positions | `query_search_performance`, free |

Searches, difficulty and traffic from the `data_` tools are estimates: say so. Search Console counts real clicks.

## Choose the keyword a page aims at

Searches a month say how many people ask, not which page answers. Before you give a keyword to a page:

1. Read who ranks: `data_serp`, up to 10 keywords a call (1 credit for 3, 3 for 10). Are the results pages of the same kind as yours (product, guide, tool, list), answering the same need? If not, drop the keyword for that page, whatever its volume. The intent label of `data_keyword_metrics` does not answer this.
2. One keyword, one page: two keywords that share 3 or more results belong on the same page (`cluster_keywords_serp`), and a page of the site already aimed at it keeps it.
3. For the page that matters: `audit_keyword_angle` with the page and the keyword (typically 9 credits). It judges each keyword against your page, and names your other pages already on it.

A keyword that brings another kind of page is an idea for that kind of page: see the `crawl82-content-plan` skill.

## The site's own numbers, from Search Console

`query_search_performance` reads Search Console now, free, against the period before. Filter in the call, not by hand afterwards.

| Question | Fields |
| --- | --- |
| Which pages lose or win the most | `by: page`, `sort: clicks_change`, `dir: asc` to lose, `desc` to win. The same `by` query, country or device says whether one search, one market or phones moved. |
| Since when | `by: day`, `period: 3m`, then `from` and `to` for exact dates |
| One country, one device | A condition on `country` (`fra`, `FR` or `France`) or `device` |
| Several words at once | `{"column":"query","op":"contains","value":["epub","srt"]}`: either word |
| Searches on page 2 of Google | `by: query`, with `position` `gt` 10 and `position` `lte` 20 |

- All conditions must hold. On a query, page, country or device they also change `totals`; on a figure they only pick rows.
- `ctr` is a share (0.02 is 2 %). A positive `places_gained` is a better position.
- `compared_with: null`: Google does not hold the period before. Say so, do not call it a fall.
- `notes` says what Google leaves out, such as rare searches it never names. Repeat it with the numbers.
- `app_url`, when present, opens the same view in the Crawl82 app: give it to the person.

For a page's clicks beside its status, title or links: `query_pages`. The whole cause of a fall: the `crawl82-traffic-drop` skill.
