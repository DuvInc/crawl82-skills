# Read a finding

- `list_issues`: every control that found something. `places` groups its pages by template: several groups under one control are often several causes. `not_checked` names what the crawl did not read.
- `list_issue_urls` with the control's code: how to fix it, and its pages, 50 at a time.
- `get_page`: one page as crawled, with its status, title, headings, canonical, links in and out, and findings.
- `query_crawl_sql`: read-only SELECT on the crawl. Take the exact column names from `describe_crawl_schema`. `target: "history"` reads past crawls and Search Console days.
- `control_reference`: why a threshold, and its sources.

`get_brief` ranks the open actions by what they are worth; pages with Search Console clicks rank higher. An empty brief on a fresh crawl means nothing crossed its threshold: `list_issues` still shows the rest.

`max_urls` on `add_site` or `update_site` caps every crawl of the site; include and exclude patterns keep it on the part that matters. When the crawl stopped at its cap, say how many pages it read out of how many the sitemap lists, and that the rest was not checked.
