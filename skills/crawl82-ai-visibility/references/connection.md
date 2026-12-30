# Connect Crawl82

Installing a skill connects nothing. Two ways in, either is enough:

- **MCP**: https://mcp.crawl82.com/mcp, through your app's sign-in. Look for the tools by their base names: an app may add a prefix.
- **CLI**: `crawl82 account` in the terminal. No tool list names it, so run it to know. Not installed: `npx -y @crawl82/cli account`.

Both missing: tell the person in one sentence that Crawl82 is not connected, and give them https://crawl82.com/agent.md, which sets up the app they have. When they cannot answer, do what you can by hand and say on the first line of the report that Crawl82 was not used.

## A refusal is not a missing tool

A sign-in that expired, a permission that is missing: stop before any write, crawl or paid run, and say which one is needed. Do not try another account or key, and do not widen permissions on the person's behalf. An `error.action_url` is the link to give them.

`get_account` returns the workspace, the plan, the balance and `credential.scopes`. Several workspaces on one login: ask which one, then pass it on each call.

| Permission | Allows |
| --- | --- |
| `account:read` | the workspace and its credits |
| `usage:read` | credit usage |
| `sites:read` | every read on sites, crawls, findings, pages and links; dry runs and saved results |
| `sites:write` | settings of a site, status of a fix, identity card, tracked prompts |
| `crawls:create` | add a site, start a crawl: these read the plan's pages, then credits |
| `recipes:run` | the analyses and the `data_` tools: these spend credits |

What a connection may do is what the person granted, inside what their role allows. A workspace administrator changes the role.

Never ask for a password, a key or a code in the chat, and never print one.

## The command line

@crawl82/cli 0.18.0 or later. `crawl82 help --json` describes every command.

To read only: `crawl82 auth login --scope account:read,usage:read,sites:read`

To crawl and run analyses too: `crawl82 auth login --scope account:read,usage:read,sites:read,sites:write,crawls:create,recipes:run`

The sign-in happens in the person's own browser; add `--device` on a machine without one. `CRAWL82_API_KEY` in the environment, made for CI, wins over a stored sign-in: a surprising workspace can come from there. Never read or print its value. `crawl82 doctor` finds a broken setup.

