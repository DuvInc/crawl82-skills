# The fix workflow in detail

## What the brief is

get_brief returns the open actions ranked by what they are worth: each with
its control, the pages concerned, the evidence and what to change. Pages with
Search Console clicks rank higher when the site has Search Console connected.
Use limit to keep it short. An empty brief on a fresh crawl means nothing
crossed a threshold, not that the crawl failed: read list_issues to see every
finding, including the ones below the brief's cut.

## Checking a fix before relaying it

- list_issue_urls site_id, code: the pages behind one finding, 50 at a time
  (offset to page).
- get_page site_id, url: one page as crawled, with its status, title, meta,
  headings, canonical, links in and out, and its findings.
- describe_crawl_schema, then query_crawl_sql: read-only SELECT on the crawl
  (table pages, links and more). Use exact column names from the schema.
- control_reference code: why a threshold, and its sources.

A finding that the user's own reading of the page contradicts is worth a
dismissed status with the reason, not a silent skip: the reason is kept and
the action stops coming back.

## Pages and credits

The plan gives pages per month. A crawl reads from them first, then from
credits past them (pages_per_credit in get_account). quote_crawl says, before
anything runs, how many pages a crawl would read and whether it can start.
max_urls on add_site or update_site caps every crawl of that site; include
and exclude globs (update_site) keep a crawl on the part of the site that
matters.

Recipes: list_recipes gives, per mode, typical and max credits and whether the
mode is free. A result still fresh in the cache opens at no cost unless
force_refresh is set. A dry run is always free.

## Connected data

Search Console and Bing are connected by the site owner in the Crawl82 app
(OAuth in a browser). An agent cannot connect them: when a recipe or the brief
says the data is missing, tell the user where to connect it and continue with
the crawl alone.

## Statuses

open, planned, done and dismissed are set by people and agents. verified is
set only by a crawl that fetched the action's pages and no longer finds the
problem; a crawl capped below those pages cannot verify it. A verified action
whose problem comes back returns to open. A done action that a later crawl
still finds stays done: compare it with list_issues before calling it fixed.
