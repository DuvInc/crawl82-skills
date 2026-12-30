---
name: crawl82-ask-pages
description: "Ask one question to tens or hundreds of pages of a website at once with Crawl82, or find the pages that contradict each other on a price, a limit or a promise. Use to check, extract, classify, tag or rewrite something on many pages: \"which posts name a competitor\", \"list every price we mention\", \"write a description for each page\". Not for one or two pages (crawl82-page-review)."
license: MIT
---

# Ask one question to many pages

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

To judge, extract, classify or rewrite something on tens or hundreds of pages, do not download them nor share them between sub-agents: `ask_pages` has a small model read each page alone and answers one row a page, with quotes copied from it (typically 7 credits for 100 pages).

1. `question`: what you want to know, in full sentences, with the rule that settles a doubtful case.
2. `fields`: one column per answer. `yes_no` or `choice` to decide, `text` with `max_chars` to write (a title, a description), `list` or `number` to extract. Say in `description` when to leave it null.
3. Try it on 5 pages (`limit: 5`), read the rows against their quotes, sharpen the question, then run it on all.
4. Read `counts`, then the rows. It reads the text the crawl kept, not the HTML nor the links: for those, `query_crawl_sql`.

To pick the pages: [choosing-pages](references/choosing-pages.md).

## Pages that contradict each other

Old prices, limits, plan names or promises left on some pages. `ask_pages` with `compare: true` notes what every page states, puts the same subjects side by side, reads both pages again on each doubt, and answers with the contradictions alone, each with the sentence of each page.

1. Run it with `all_urls` and `compare: true`, without `question` nor `fields`: it covers prices, plans, limits, features, figures and promises. Up to 1,000 pages a run, the most visited first; on a larger site, one `url_pattern` a run for the sections that state facts, and say which were not read. Typically 10 to 70 credits for 300 pages, with the length of the pages; ask the person first over 20. For one subject only, give the `question` ("What does this page say about refunds?") and a `list` field.
2. Read `contradictions`, all of it: it is short. Open both pages before you report (`get_page`, `search_site_text`): about one in four is two plans, two settings or two periods that only look alike.
3. `older_statements`: a page that tells how things were at a date it names. Not an error; worth a note on the page when a reader would take it for today.
4. Quote each sentence as it is written. Say which page is right, or that the person has to say, and name every page to correct: `also_on`, then the others `search_site_text` finds for the wrong value (free).
5. It finds much, not everything: two runs do not name the same doubts, and an empty list is no proof. `complete: false` means part of the comparison failed: run it again.
