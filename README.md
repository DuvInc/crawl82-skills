# Crawl82 skills

Work with your own Crawl82 workspace from a compatible assistant or coding agent.
These skills teach the workflow around Crawl82's existing API, MCP server and CLI.
The work runs in Crawl82; installing a skill does not connect an account or grant
file access.

## Skills

| Skill | Outcome |
| --- | --- |
| `crawl82-manage-workspace` | Identify the workspace; check plan, credits, expiring grants, usage and the permissions this connection holds. Read-only. |
| `crawl82-fix-seo` | Any SEO or AI-search job on a site: an audit, more clicks, a traffic drop, what to write, AI answers, one question over hundreds of pages, one keyword. Finds the pages, checks them, ships the fixes in your code and verifies them. Asks before a run over 20 credits. |

## Install

Start with the [agent setup instructions](agent-setup/README.md). They adapt to
the actual client, reuse existing connections and verify the account without
spending credits. OAuth consent stays with the user. The setup prompt is
published at https://crawl82.com/docs/agent-setup/prompt.md.

Install a selected skill in a compatible coding agent:

```sh
npx skills add https://github.com/DuvInc/crawl82-skills/tree/v0.2.0 --skill crawl82-manage-workspace --agent codex
```

For Claude Code, clone the release and add its local marketplace:

```sh
git clone --branch v0.2.0 --depth 1 https://github.com/DuvInc/crawl82-skills.git
```

```text
/plugin marketplace add ./crawl82-skills
/plugin install crawl82@crawl82-skills
```

You can also download individual skill ZIPs or the Claude and OpenAI plugin
ZIPs from Releases. Only call a surface supported after checking
[COMPATIBILITY.md](COMPATIBILITY.md). Source installation and plugin
installation are alternatives; installing both shows the same workflow twice.

## Connect your own workspace

The remote MCP endpoint is `https://api.crawl82.com/mcp`. Use the host's
OAuth connection flow. Tool names can be prefixed by the host; keep their base
names unchanged. An individual skill installation may need a separate MCP setup.

For a terminal workflow, install the CLI and sign in on your machine:

```sh
npm install --global @crawl82/cli@0.13.0
crawl82 auth login --scope account:read,usage:read,sites:read
crawl82 account --json
```

Add `sites:write` to let an agent mark fixes, and `crawls:create` and
`recipes:run` only if you want it to crawl and run paid recipes. Workspace administrators can cap what members delegate. Do not paste
an API key into a conversation or copy someone else's workspace credential.

## Example requests

- "Check my Crawl82 workspace, credits, expiring grants and permissions without running anything."
- "My traffic fell since last month. Find out why."
- "Which of my blog posts name a competitor, and which one?"
- "Show me the five SEO fixes worth doing first on my site, with their pages."
- "Apply this week's Crawl82 fixes in this repository, then mark them done."
- "Recrawl my site if it stays within this month's pages, then tell me what changed."

Reading, a crawl quote and a recipe dry run spend nothing. A crawl reads from
the plan's pages of the month, then credits; a paid recipe spends credits. A
skill respects an existing authorization that covers the cost, and asks when a
choice would change cost or scope.

## Development and releases

These commands need a source checkout. ZIPs are installation packages.

```sh
npm ci
npm run check
claude plugin validate . --strict
```

`npm run check` generates, validates, tests and builds, and runs offline once
dependencies are installed. Builds create deterministic plugin and skill ZIPs,
a static skills catalog with file digests and SHA256SUMS in `dist/`. Packages
contain no credentials, hooks or automatic approval grants.

See [VALIDATION.md](VALIDATION.md), [CONTRIBUTING.md](CONTRIBUTING.md),
[SECURITY.md](SECURITY.md) and [packaging/SUBMISSION.md](packaging/SUBMISSION.md).

## Documentation and support

[Documentation](https://crawl82.com/docs),
[contact](https://crawl82.com/contact),
[privacy](https://crawl82.com/privacy-policy),
[terms](https://crawl82.com/terms-and-conditions).

The MIT license covers these instructions and helper code. Use of the hosted
Crawl82 service follows its terms and account permissions.
