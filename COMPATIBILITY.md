# Compatibility

## Requirements and evidence

| Surface | Distribution path | What must be verified |
| --- | --- | --- |
| Codex and coding agents | Individual Agent Skills or portable plugin | Skill discovery, MCP or CLI connection and local file access. |
| Claude Code | Claude marketplace and plugin, or individual skills | Native manifest validation, model activation cases, OAuth. |
| Claude chat and Cowork | Plugin or skill ZIP plus remote connector | Account install and connect; CLI validation alone does not prove it. |
| ChatGPT | Portable OpenAI plugin package | Portal scans and OAuth; repository publication alone does not list the plugin. |
| Other agents | Skills installer or manual MCP setup | The host's own documented remote MCP and OAuth route. |

The source format is portable. Runtime tools, permissions and network access
vary by surface. Read the release validation report for tests actually run.
No package requires MCP Apps UI, local hooks or blanket permission grants.

Node.js 20+ is enough to run the skills; repository development tools need
Node.js 22+. CLI examples were checked against @crawl82/cli 0.13.0.

MCP uses https://api.crawl82.com/mcp. The workspace's limits and plan
entitlements are read live, never frozen into the skills.

Fill the "Verified" column below per release, only from a real test:

| Surface | Version tested | Date | Verified |
| --- | --- | --- | --- |
| Codex | | | [ ] |
| Claude Code (skills folder, MCP and CLI) | 2.1.351 | 2026-12-22 | [x] |
| Claude chat | | | [ ] |
| ChatGPT | | | [ ] |
