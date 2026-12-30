---
name: crawl82-traffic-drop
description: "Find why a website lost traffic, with Crawl82: a season or a real fall, which section, since when, and the cause (lost links, pages that fail, indexing, a competitor). Use when the person says traffic, clicks, visits or rankings dropped, or asks what changed. Not to win more clicks on a stable site (crawl82-grow-clicks)."
license: MIT
---

# Explain a traffic drop

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

Without Search Console the drop itself cannot be seen: say so first, in one line, with where to connect it (the site's settings in the Crawl82 app). Then do not stop: run steps 3 and 4 and read the latest crawl's errors (`list_issues`), because pages that fail, redirect or left the index, and lost links, are causes that show without it. Give what you find as possible causes, never as the cause.

1. Free: `get_site_overview` (clicks over 28 days against the 28 before), then `query_search_performance`, several calls in one step:
   - `by: page, sort: clicks_change, dir: asc`: the pages that lost the most. The same `by: query`, `by: country` and `by: device` say whether the drop is one search, one market or phones only.
   - `by: day, period: 3m`: the day it began. Then `from` that day, on the page or the country that fell, to measure it alone.
   `compared_with: null` means the history does not hold the period before: say the comparison is not possible yet instead of reading a drop into it. Repeat what `notes` says is left out.
   Group the losers by section (the first folder of the path) and say which section fell and by how much.
2. `diagnose_traffic_drop` (1 credit): seasonality against a real regression, the date it started, the likely causes.
3. `audit_indexation_health` (2 credits): pages that had clicks and now answer 4xx, redirect or are not indexable.
4. `find_broken_backlinks` (typically 13 credits): backlinked URLs that now fail. A 301 gives their authority back.
5. Compare the crawls when the date matches a deploy: `get_site` lists them; `list_issues` shows what is new since the previous crawl.
6. If one page fell alone: `diagnose_ctr_gap` and `analyze_serp_gap` on it (a competitor or a SERP feature took the clicks).

Report: the drop in numbers, the cause with its evidence, the fix (redirects, restore links, revert a template change), and how to check recovery.

Typical total: 16 to 19 credits. A run whose dry run answers `confirm_required` waits for the person's yes; the others need none.
