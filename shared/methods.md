# The same operation on MCP, the CLI and REST

This file is canonical in shared/ and copied by the build into each skill.

Use the connection that works. The three reach the same workspace, at the same price.

| Situation | Use |
| --- | --- |
| {{displayName}}'s tools are in this session | MCP |
| A terminal, scripts, CI | CLI ({{cliBin}}) |
| An application with its own HTTP client | REST ({{apiBase}}) |
| Both MCP and a terminal | Either. The CLI for hundreds of rows, or to keep a result as a file. |

## Reading results from the CLI

- Commands take flags where MCP takes fields: `url_pattern` is `--url-pattern`, `dry_run: true` is
  `--dry-run`, `accept_quote: true` is `--yes`. `{{cliBin}} <command> --help` gives the exact list.
- A large answer is best kept in a file. Then read all of it: list its keys and the length of each list
  first, and go through every list that holds findings. A field nobody opened is a finding nobody reports.
- Errors are one JSON envelope on the last line of stderr. The exit code says what to do: 2 fix the
  command or ask about credits, 3 sign in or ask for a scope, 4 no such id, 5 wait, 6 read the state again.

## Operations

`{{cliBin}}` comes before each CLI command. A site's id goes first: `{{cliBin}} issues list <site_id>`.

<!-- operations:start, written by npm run sync:tools -->
| What | MCP tool | CLI | REST |
| --- | --- | --- | --- |
| Retrieve the authenticated workspace | `get_account` | `account` | `GET /account` |
| List the workspaces this credential can act on | `list_workspaces` | `workspaces list` | `GET /workspaces` |
| Submit feedback about using Crawl82 | `send_feedback` | `feedback send` | `POST /feedback` |
| Retrieve the credit balance and every grant | `get_credit_balance` | `credits` | `GET /credits` |
| Retrieve credit usage over time | `get_usage` | `usage` | `GET /usage` |
| List sites | `list_sites` | `sites list` | `GET /sites` |
| Add a site and start its first crawl | `add_site` | `sites add` | `POST /sites` |
| Retrieve a site | `get_site` | `sites get` | `GET /sites/{site}` |
| Update a site | `update_site` | `sites update` | `PATCH /sites/{site}` |
| Site overview | `get_site_overview` | `sites overview` | `GET /sites/{site}/overview` |
| The agent brief | `get_brief` | `brief` | `GET /sites/{site}/brief` |
| List findings | `list_issues` | `issues list` | `GET /sites/{site}/issues` |
| URLs of one finding | `list_issue_urls` | `issues urls` | `GET /sites/{site}/issues/{code}/urls` |
| Query crawled pages | `query_pages` | `pages query` | `POST /sites/{site}/pages/query` |
| Query Search Console | `query_search_performance` | `search-performance` | `POST /sites/{site}/search-performance` |
| Retrieve one crawled page | `get_page` | `pages get` | `GET /sites/{site}/page` |
| List actions | `list_actions` | `actions list` | `GET /sites/{site}/actions` |
| Set the status of actions | `set_action_status` | `actions update` | `PATCH /sites/{site}/actions` |
| Why a control's threshold | `control_reference` | `controls get` | `GET /controls/{code}` |
| Start a crawl | `start_crawl` | `crawls start` | `POST /sites/{site}/crawls` |
| Quote a crawl | `quote_crawl` | `crawls quote` | `GET /sites/{site}/crawls/quote` |
| Crawl progress | `get_crawl` | `crawls get` | `GET /sites/{site}/crawls/{crawl}` |
| Stop a crawl | `cancel_crawl` | `crawls cancel` | `POST /sites/{site}/crawls/{crawl}/cancel` |
| Describe crawl and history SQL schemas | `describe_crawl_schema` | `sql schema` | `GET /sites/{site}/schema` |
| Run read-only SQL on crawl or site history | `query_crawl_sql` | `sql query` | `POST /sites/{site}/sql` |
| Search crawled site text | `search_site_text` | `pages search` | `GET /sites/{site}/search` |
| Compact page outline | `get_page_outline` | `pages outline` | `GET /sites/{site}/page/outline` |
| Structured data plan | `get_schema_plan` | `sites schema-plan` | `GET /sites/{site}/schema-plan` |
| Local link neighborhood | `get_link_neighborhood` | `pages links` | `GET /sites/{site}/page/links` |
| List internal links and anchors | `list_links` | `links list` | `GET /sites/{site}/links` |
| Read a topic | `get_topic_report` | `topics get` | `GET /sites/{site}/topics/{topic}` |
| Read one saved tool run | `get_insight` | `insights get` | `GET /sites/{site}/insights/{insight}` |
| Read the site identity card | `get_site_identity` | `sites identity` | `GET /sites/{site}/identity` |
| Update the site identity card | `update_site_identity` | `sites identity-update` | `PATCH /sites/{site}/identity` |
| List tracked prompts | `list_tracked_prompts` | `prompts list` | `GET /sites/{site}/prompts` |
| Track prompts | `add_tracked_prompts` | `prompts add` | `POST /sites/{site}/prompts` |
| Suggest prompts to track | `suggest_prompts` | `prompts suggest` | `GET /sites/{site}/prompts/suggestions` |
| Update a tracked prompt | `update_tracked_prompt` | `prompts update` | `PATCH /sites/{site}/prompts/{prompt}` |
| List a prompt's answers | `get_prompt_answers` | `prompts answers` | `GET /sites/{site}/prompts/{prompt}/answers` |
| Read prompt tracking | `get_ai_visibility` | `prompts visibility` | `GET /sites/{site}/ai-visibility` |
| List the guides | `list_skills` | `skills list` | `GET /skills` |
| Read a guide | `get_skill` | `skills get` | `GET /skills/{skill}` |
| List SEO/GEO recipes | `list_recipes` | `recipes list` | `GET /recipes` |
| Run an SEO/GEO recipe | `run_recipe` | `recipes run` | `POST /sites/{site}/recipes/{recipe}` |
| Read a background recipe run | `get_recipe_run` | `recipes get-run` | `GET /sites/{site}/recipe-runs/{run}` |
| Plan a review | `plan_review` | `sites plan` | `GET /sites/{site}/plan` |
| Keyword metrics | `data_keyword_metrics` | `data keyword-metrics` | `POST /data/keyword-metrics` |
| Keyword ideas | `data_keyword_suggestions` | `data keyword-suggestions` | `POST /data/keyword-suggestions` |
| Google search box suggestions | `data_autocomplete` | `data autocomplete` | `POST /data/autocomplete` |
| Google results | `data_serp` | `data serp` | `POST /data/serp` |
| Ask AI assistants a prompt | `data_ai_answers` | `data ai-answers` | `POST /data/ai-answers` |
| Domain traffic | `data_domain_traffic` | `data domain-traffic` | `POST /data/domain-traffic` |
| Search competitors | `data_competitors` | `data competitors` | `POST /data/competitors` |
| Top pages of domains | `data_domain_pages` | `data domain-pages` | `POST /data/domain-pages` |
| Keywords of domains | `data_domain_keywords` | `data domain-keywords` | `POST /data/domain-keywords` |
| Keyword gap | `data_keyword_gap` | `data keyword-gap` | `POST /data/keyword-gap` |
| Backlinks | `data_backlinks` | `data backlinks` | `POST /data/backlinks` |
| Reddit discussions | `data_discussions` | `data discussions` | `POST /data/discussions` |
| Page speed | `data_page_speed` | `data page-speed` | `POST /data/page-speed` |
| Read a Data run | `get_data_run` | `data get-run` | `GET /data/runs/{run}` |
| Quote a full audit | `quote_audit` | `audit quote` | `GET /sites/{site}/audits/quote` |
| Start a full audit | `start_audit` | `audit start` | `POST /sites/{site}/audits` |
| List a site's full audits | `list_audits` | `audit list` | `GET /sites/{site}/audits` |
| Retrieve a full audit | `get_audit` | `audit get` | `GET /audits/{audit}` |
| List a full audit's files | `list_audit_files` | `audit files` | `GET /audits/{audit}/files` |
| Read a full audit's file | `read_audit_file` | `audit read` | `GET /audits/{audit}/file` |
| Download a full audit | none | `audit pull` | `GET /audits/{audit}/zip` |
<!-- operations:end -->
