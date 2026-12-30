---
name: crawl82-ship-and-verify
description: "Work through the SEO fixes Crawl82 found, mark them, and prove they worked. Covers the work orders of an audit, dismissing a finding that is wrong for the site, telling search engines, and the crawl that verifies. Use when the person says \"apply the fixes\", has just deployed, or asks whether a change paid off. Not to look for new problems (crawl82-full-audit)."
license: MIT
---

# Ship fixes and verify them

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

Crawl82 reads the site, it never edits it: the change is made in the person's code or CMS.

## While you fix

1. `list_actions`: the open fixes, most valuable first. An audit Crawl82 already made (a folder with INDEX.md, or `list_audits`) comes with its work orders: take them in order, and check each on the live page first.
2. One cause at a time, on a branch, the template before the pages. `set_action_status`: planned while you work.
3. A finding that is wrong for this site (a deliberate 410, a page kept out of Google on purpose): check it against the code and what the person said, then dismiss it with one sentence of reason. It stops coming back.
4. Before the merge, when a preview is online: `check_preview_url`.

## Once it is live

1. `set_action_status`: done, only for what you changed and deployed.
2. `notify_search_engines` with the changed URLs (1 credit): Bing and the other IndexNow engines read them again.
3. `verify_fix_impact` with a `change_summary` (1 credit): it records the change, then compares clicks before and after in Search Console. Ask it again in 2 to 4 weeks.
4. `quote_crawl`, then `start_crawl`: a crawl within the month's pages costs no credits; one that spends credits waits for the person's yes. Follow it with `get_crawl`; do not start a second one.

Only a crawl marks an action verified, when it read its pages again and no longer finds the problem. A crawl capped below those pages cannot. An action marked done that the next crawl still finds is not fixed: compare it with `list_issues`.

Report: what is verified, what is done and waits for a crawl, what came back, and what you dismissed with the reason.
