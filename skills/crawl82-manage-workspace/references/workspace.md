# Workspace operations

## Local CLI setup

Check `crawl82 --version` and `crawl82 help --json`.

```sh
crawl82 auth login --scope account:read,usage:read,sites:read
crawl82 auth status --json
crawl82 account --json
crawl82 credits --json
crawl82 usage --from 2026-10-01 --to 2026-10-02 --granularity day --json
```

Login opens the user's own browser; add `--device` on a machine without one.
The read-only scopes above are enough for everything in this skill. An
`CRAWL82_API_KEY` in the environment overrides stored credentials even when a
profile is selected, so a surprising workspace can come from the environment.
`auth status` shows where the credential comes from; never print the variable.
`crawl82 doctor` diagnoses a broken setup; sanitize its output before sharing it.

## MCP and API onboarding

MCP: connect the Crawl82 server using the host's OAuth flow, approve the intended
workspace and scopes on the consent screen, then call `get_account`.
REST: use an existing OAuth or API-key client with the least scopes needed.

## Reading the responses

`get_account` returns `workspace` (id, name, slug, plan), `credit_balance`,
`entitlements` (the plan's limits: sites, pages per month, URLs per crawl,
pages per credit), `capabilities` (`crawls`, `webhooks`) and `credential`
(this connection's `scopes`). A capability that is false means the workspace cannot use that
feature at all; true does not prove this connection holds the scope.

`get_credit_balance` returns `balance`, `plan`, `monthly_allowance`,
`next_refill_estimated_at` and `grants`, each with `amount`, `used`,
`remaining`, `granted_at` and `expires_at`. Oldest expiring grants are spent
first, so an expiring grant is a reason to use credits, not a second balance.

`get_usage` returns `from`, `to`, `granularity`, `totals` (credits used) and
`points`. Pages crawled this month are not credits: quote_crawl on a site gives
the pages left. An empty `points` list with non-zero totals is normal
for a short range; report the totals.

## What needs the app

Creating a workspace, inviting or removing members, changing a role, setting
the per-member permission ceiling, creating or revoking API keys, changing the
plan and buying credits are done in the Crawl82 app by an administrator. Say so
plainly and link the app instead of improvising a call.
