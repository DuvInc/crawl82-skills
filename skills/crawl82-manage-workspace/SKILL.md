---
name: crawl82-manage-workspace
description: Identify the connected Crawl82 workspace, through its MCP tools or the `crawl82` command in the terminal, and check its plan, pages left this month, credit balance, expiring credit grants, usage and the permissions this connection holds, using read-only tools. Use for onboarding, "how many credits do I have", "can this connection crawl" and access problems. Not for crawling, reading a site or running recipes (use crawl82-fix-seo), and not for changing members, roles, billing or credentials, which happen in the Crawl82 app.
license: MIT
compatibility: Crawl82 CLI, authenticated MCP or REST client. Members, roles, invitations, billing and credential administration require the Crawl82 web app.
---

# Check your Crawl82 workspace

Use [connection guidance](references/connection.md), [method selection](references/methods.md)
and [workspace operations](references/workspace.md). Everything here reads and
changes nothing, so it never spends credits.

1. Identify the outcome: connect, verify identity, check credits, inspect
   usage, or diagnose why something is refused. Onboarding a connection is
   distinct from creating a workspace. Do not crawl or run a recipe as a
   connectivity test, and never create credentials silently.
2. Reuse the user's configured connection: the MCP tools of this session, or
   `crawl82 account` in the terminal. A missing MCP tool alone proves nothing.
   If both are missing, give the user https://crawl82.com/agent.md and stop. Do not ask for a token in chat, and do not
   start an interactive login unless the request covers setup.
3. Call get_account on the intended connection before anything else. Report
   the workspace name and slug, the plan, the balance and the entitlements.
   Check it is the workspace the user means. On a mismatch, say so; do not
   switch profile or workspace yourself.
4. Work out what this connection can actually do. The scopes it holds decide
   that, not the plan: account:read, usage:read and sites:read are reads,
   sites:write changes site settings and fix statuses, crawls:create and
   recipes:run spend pages and credits. Say which are missing
   for the user's goal. The member's role can narrow them further; ask a
   workspace administrator to resolve a ceiling.
5. For credits call get_credit_balance and read the whole response: the
   balance, the monthly allowance, and each grant with its remaining amount and
   expires_at. The balance is what can be spent now. A grant that expires soon
   is a separate fact, and next_refill_estimated_at is an estimate, never a
   promise. A null allowance means the plan states none. Recheck before
   spending: another run may have reserved credits since.
6. For usage call get_usage with an explicit from and to and a granularity that
   fits the question. Report the totals and the period. Omitted dates mean the
   last 30 days. Do not invent a per-member breakdown from aggregate totals.
7. For members, roles, invitations, API keys, subscription changes or buying
   credits, send the user to the Crawl82 app and a workspace administrator. These
   are not API or MCP write operations. Do not invent a call for them or
   promise a completed purchase.
8. Close with readiness and the one remaining action, if any. Report errors by
   code and request id, never with secrets or page content.
