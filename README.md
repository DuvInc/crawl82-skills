# SEO skills by Crawl82

11 skills that teach your AI agent to do SEO and AI-search work the way a senior SEO would: which data to read first, which pages matter, when to stop and ask, and how to prove a fix worked. They run on your own [Crawl82](https://crawl82.com) workspace: your crawl, your Search Console, live Google results, backlinks and AI answers.

| Skill | Use it to |
| --- | --- |
| [`crawl82-ai-visibility`](skills/crawl82-ai-visibility/SKILL.md) | Get named by ChatGPT and Google AI |
| [`crawl82-ask-pages`](skills/crawl82-ask-pages/SKILL.md) | Ask one question to hundreds of pages |
| [`crawl82-content-plan`](skills/crawl82-content-plan/SKILL.md) | Plan what to write, merge or remove |
| [`crawl82-full-audit`](skills/crawl82-full-audit/SKILL.md) | Audit a site and rank what to fix |
| [`crawl82-grow-clicks`](skills/crawl82-grow-clicks/SKILL.md) | Get more clicks from Google |
| [`crawl82-manage-workspace`](skills/crawl82-manage-workspace/SKILL.md) | Check credits, plan and permissions |
| [`crawl82-page-review`](skills/crawl82-page-review/SKILL.md) | Check one page in depth |
| [`crawl82-search-data`](skills/crawl82-search-data/SKILL.md) | Look up keywords, rivals and clicks |
| [`crawl82-ship-and-verify`](skills/crawl82-ship-and-verify/SKILL.md) | Ship fixes and check they worked |
| [`crawl82-technical-health`](skills/crawl82-technical-health/SKILL.md) | Fix errors, indexing and speed |
| [`crawl82-traffic-drop`](skills/crawl82-traffic-drop/SKILL.md) | Find why traffic fell |

Each skill is a Markdown file. Your agent opens the one that fits what you ask; you do not have to name it.

## Install

**Claude Code**, skills and connection together:

```text
/plugin marketplace add DuvInc/crawl82-skills
/plugin install crawl82@crawl82-skills
```

**Codex, Cursor and other coding agents**:

```sh
npx skills add DuvInc/crawl82-skills
```

**Claude on the web, ChatGPT and any app that takes an MCP server**: add `https://mcp.crawl82.com/mcp`. Apps that read skills from a server get these ones with it.

Not sure which? Tell your agent: "Set up Crawl82 for me by following https://crawl82.com/agent.md".

## Connect your workspace

A skill carries a method, not data. The work runs in Crawl82, through one of two ways in:

- the MCP server above, with your app's sign-in;
- the command line: `npm install --global @crawl82/cli`, then `crawl82 auth login`. The skills need version 0.18.0 or later.

You choose what your agent may do when you sign in, and you can take it back in the app. Never paste a key into a conversation.

## What it costs

The skills are free, under the MIT license. Crawl82 needs a [plan](https://crawl82.com/pricing). Reads, quotes and dry runs are free. Once you asked for a job, a run of 20 credits or less goes ahead and your agent says what it spent. Above 20 it asks first, and again before going past 100 in one request.

## Try

- "Improve my site's SEO."
- "My traffic fell since last month. Find out why."
- "Which pages should I improve to get more clicks?"
- "Does ChatGPT recommend us? Who does it name instead?"
- "Which of my blog posts name a competitor, and which one?"
- "Apply this week's fixes in this repository, then check they worked."

## This repository is generated

Version 0.4.0. The skills are written beside Crawl82's own code, where a test fails when one names a tool that does not exist, then published here. The MCP server and the command line serve the same texts. Found something wrong or missing? Open an issue: a pull request would be overwritten by the next release.

[Documentation](https://crawl82.com/docs) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Contact](https://crawl82.com/contact) · [Privacy](https://crawl82.com/privacy-policy) · [Terms](https://crawl82.com/terms-and-conditions)
