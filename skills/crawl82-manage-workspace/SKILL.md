---
name: crawl82-manage-workspace
description: "Check a Crawl82 workspace without changing anything: the plan, the pages left this month, the credit balance and the credits that expire, usage, and what this connection may do. Use for \"how many credits do I have\", \"can you crawl my site\", a first connection, or a call that is refused. Not to work on a website's SEO (crawl82-full-audit), and not to change members, billing or keys, which happens in the Crawl82 app."
license: MIT
---

# Check the workspace

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

Everything here is a read: it changes nothing and spends nothing. Do not crawl or run an analysis to test a connection.

1. `get_account`: say the workspace's name, its plan, the balance and the limits. Check it is the one the person means. When it is not, say so; do not change workspace yourself.
2. What this connection may do is in `credential.scopes`, not in the plan. Name the permission missing for what the person wants, from the table in [connection](references/connection.md).
3. Credits: `get_credit_balance`, read whole. `balance` can be spent now. Each grant has its `remaining` and its `expires_at`; the oldest is spent first, so one that expires soon is a reason to use credits, not a second balance. `next_refill_estimated_at` is an estimate, never a promise. `monthly_allowance: null` means the plan states none.
4. Usage: `get_usage` with `from`, `to` and `granularity`; without dates, the last 30 days. Give the total and the period. It holds no figure per member: do not invent one. An empty `points` list with a total is normal on a short range.
5. Pages crawled are not credits: `quote_crawl` on a site gives the pages left this month.
6. Members, roles, invitations, API keys, the plan and buying credits are changed in the Crawl82 app by an administrator. Say so, and give the link.

End with what is ready, and the one thing left to do, if any. Report an error by its code and request id, never with a secret.
