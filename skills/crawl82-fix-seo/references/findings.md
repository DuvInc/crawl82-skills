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
Search Console there are no real clicks, impressions or positions, and `diagnose_traffic_drop` cannot run. Say so in
one line, run the rest, and give the tools that need a search the `query` yourself.

## Pages a crawl may read

`max_urls` on `add_site` or `update_site` caps every crawl of the site; include and exclude patterns keep it on the
part that matters. When the crawl stopped at its cap, say how many pages it read out of how many the sitemap lists,
and that the rest was not checked.
