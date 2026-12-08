# Choosing CLI, MCP or REST

This file is canonical in shared/ and copied by the build into each skill.

Prefer the connection the user already has and has authorized. Switch only
when a capability is missing, never to get around a permission failure.

| Situation | Use |
| --- | --- |
| A chat assistant with a connected {{displayName}} server | MCP |
| A terminal, scripts, CI, or an agent that can run commands | CLI ({{cliBin}}) |
| An application with its own HTTP client | REST ({{apiBase}}) |

## Equivalent operations

| Operation | MCP tool | CLI | REST |
| --- | --- | --- | --- |
| Workspace, plan, limits, this connection's scopes | get_account | {{cliBin}} account | GET /account |
| Credit grants and expiry | get_credit_balance | {{cliBin}} credits | GET /credits |
| Credits spent over a period | get_usage | {{cliBin}} usage | GET /usage |
| The workspace's sites | list_sites | {{cliBin}} sites list | GET /sites |
| Add a site (starts its first crawl) | add_site | {{cliBin}} sites add | POST /sites |
| Change a site (page cap, patterns, cadence) | update_site | {{cliBin}} sites update | PATCH /sites/{id} |
| What a crawl would read and cost | quote_crawl | {{cliBin}} crawls quote | GET /sites/{id}/crawls/quote |
| Start a crawl | start_crawl | {{cliBin}} crawls start | POST /sites/{id}/crawls |
| A crawl's progress | get_crawl | {{cliBin}} crawls get | GET /sites/{id}/crawls/{crawl_id} |
| The fixes worth doing first | get_brief | {{cliBin}} brief | GET /sites/{id}/brief |
| Findings, and the pages behind one | list_issues, list_issue_urls | {{cliBin}} issues list, issues urls | GET /sites/{id}/issues, /issues/{code}/urls |
| One page as crawled | get_page | {{cliBin}} pages get | GET /sites/{id}/page |
| Read-only SQL on the crawl | describe_crawl_schema, query_crawl_sql | {{cliBin}} sql schema, sql query | GET /sites/{id}/schema, POST /sites/{id}/sql |
| Fixes and their status | list_actions, set_action_status | {{cliBin}} actions list, actions update | GET, PATCH /sites/{id}/actions |
| Recipes and their cost | list_recipes | {{cliBin}} recipes list | GET /recipes |
| Run a recipe (dry run first) | run_recipe | {{cliBin}} recipes run | POST /sites/{id}/recipes/{recipe} |
| Quote or start a full audit | quote_audit, start_audit | {{cliBin}} audit quote, audit start | GET /sites/{id}/audits/quote, POST /sites/{id}/audits |
| Follow and read a full audit | list_audits, get_audit, list_audit_files, read_audit_file | {{cliBin}} audit list, audit get, audit files, audit read, audit pull | GET /audits/{id}, /audits/{id}/files |

Costs nothing: every read, a crawl quote, a recipe dry run, opening a fresh cached recipe (`max_credits: 0`), quote_audit, update_site and
set_action_status. Spends: a crawl reads from the plan's pages of the month,
then credits past them; a paid recipe or start_audit spends credits (list_recipes and quote_audit give typical and maximum cost). add_site starts a crawl at once.
