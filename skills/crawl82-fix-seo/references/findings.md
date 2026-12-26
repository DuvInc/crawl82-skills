# Reading, checking and closing findings

## From a finding to its cause

- `list_issues`: every control that found something. `places` groups its pages by template: several groups under
  one control are often several causes. `not_checked` names what the crawl did not read.
- `list_issue_urls` with the control's code: how to fix it, and its pages, 50 at a time.
- `get_page`: one page as crawled, with its status, title, headings, canonical, links in and out, and findings.
- `query_crawl_sql`: read-only SELECT on the crawl. Take the exact column names from `describe_crawl_schema`.
  `target: "history"` reads past crawls and Search Console days.
- `control_reference`: why a threshold, and its sources.

`get_brief` ranks the open actions by what they are worth; pages with Search Console clicks rank higher. An empty
brief on a fresh crawl means nothing crossed its threshold: `list_issues` still shows the rest.

## Clicks and positions, read from Google now

`query_search_performance` reads Search Console at the moment of the call, free, against the period before.
Filter in the call, not by hand afterwards.

| Question | Fields |
| --- | --- |
| Which pages lose the most | `by: page`, `sort: clicks_change`, `dir: asc`. The same `by` query, country or device says whether one search, one market or phones fell. |
| Since when | `by: day`, `period: 3m`, then `from` and `to` for exact dates |
| One country, one device | A condition on `country` (`fra`, `FR` or `France`) or `device` |
| Several words at once | `{"column":"query","op":"contains","value":["epub","srt"]}`: either word |
| Searches on page 2 of Google | `by: query`, with `position` `gt` 10 and `position` `lte` 20 |

```sh
crawl82 search-performance <site_id> --by page --country France --device mobile --sort clicks_change --dir asc
crawl82 search-performance <site_id> --by query --query epub,srt --conditions '[{"column":"position","op":"gt","value":10},{"column":"position","op":"lte","value":20}]' --sort impressions
```

- All conditions must hold. On a query, page, country or device they also change `totals`; on a figure they only
  pick rows.
- `ctr` is a share (0.02 is 2 %). A positive `places_gained` is a better position.
- `compared_with: null`: Google does not hold the period before. Say so, do not call it a fall.
- `notes` says what Google leaves out, such as rare searches it never names. Repeat it with the numbers.
- `app_url`, when present, opens the same view in the Crawl82 app: give it to the user.

For a page's clicks beside its status, title or links, use `query_pages`. For past crawls, use `query_crawl_sql`.

## A finding that is wrong for this site

A deliberate 410, a page kept out of Google on purpose, a rule of the product: Crawl82 cannot know. Check against
the code and what the user said, then dismiss the action with the reason. The reason is kept, and the action stops
coming back.

## Statuses

People and agents set open, planned, done and dismissed. Only a crawl sets verified, when it read the action's pages
again and no longer finds the problem: a crawl capped below those pages cannot. A verified action whose problem
comes back returns to open. An action marked done that a later crawl still finds stays done: compare it with
`list_issues` before calling it fixed.

## What is missing without a connection

Search Console and Bing are connected by the site's owner in the Crawl82 app; an agent cannot do it. Without
Search Console there are no real clicks, impressions or positions, and `query_search_performance` and
`diagnose_traffic_drop` cannot run. Say so in
one line, run the rest, and give the tools that need a search the `query` yourself.

## Pages a crawl may read

`max_urls` on `add_site` or `update_site` caps every crawl of the site; include and exclude patterns keep it on the
part that matters. When the crawl stopped at its cap, say how many pages it read out of how many the sitemap lists,
and that the rest was not checked.
