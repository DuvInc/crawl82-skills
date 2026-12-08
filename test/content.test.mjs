import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ROOT, walk } from "../scripts/validate.mjs";

const config = JSON.parse(readFileSync(resolve(ROOT, "packaging/config.json"), "utf8"));

test("every brand URL comes from config and the MCP origin is the one declared", () => {
  assert.match(config.endpoint, /^https:\/\/.+\/mcp$/);
  for (const server of [".mcp.json", "mcp.json"]) {
    const entry = JSON.parse(readFileSync(resolve(ROOT, server), "utf8")).mcpServers[config.serverName];
    assert.equal(entry.url, config.endpoint);
  }
});

// The real server's tools, as tools/list returns them. A skill that names another one sends an agent
// to call something that does not exist (an earlier version named task tools that never existed).
const TOOLS = [
  "get_account", "get_credit_balance", "get_usage", "send_feedback", "list_sites", "get_brief", "get_site_overview",
  "get_site", "list_issues", "list_issue_urls", "query_pages", "get_page", "list_actions", "control_reference",
  "set_action_status", "update_site", "quote_crawl", "start_crawl", "get_crawl", "cancel_crawl", "add_site",
  "describe_crawl_schema", "query_crawl_sql", "search_site_text", "get_page_outline", "get_schema_plan",
  "get_link_neighborhood", "list_links", "get_module_report", "get_site_identity", "update_site_identity",
  "list_recipes", "run_recipe",
  "quote_audit", "start_audit", "list_audits", "get_audit", "list_audit_files", "read_audit_file",
];
const RECIPES = ["verify_fix_impact", "notify_search_engines"];

test("skills name only MCP tools that exist", () => {
  const known = new Set([...TOOLS, ...RECIPES]);
  for (const skill of config.skills) {
    const text = walk(resolve(ROOT, "skills", skill.name)).filter((f) => f.endsWith(".md"))
      .map((f) => readFileSync(resolve(ROOT, "skills", skill.name, f), "utf8")).join("\n");
    for (const [tool] of text.matchAll(/\b(?:get|list|create|update|delete|run|suggest|cancel|send|add|start|quote|set|describe|query|search|control|verify|notify)_[a-z_]+\b/g)) {
      if (["dry_run", "next_cursor", "credit_balance", "max_urls", "max_credits", "expected_revision", "force_refresh", "query_crawl_sql"].includes(tool) && !TOOLS.includes(tool)) continue;
      assert.ok(known.has(tool), skill.name + " mentions unknown tool " + tool);
    }
  }
});

test("the mock catalogue is the real tool list", () => {
  const mocked = JSON.parse(readFileSync(resolve(ROOT, "evals/mocks/crawl82/_tools.json"), "utf8")).tools.map((t) => t.name);
  for (const name of mocked) assert.ok(TOOLS.includes(name), "mock of unknown tool " + name);
});

test("the fix skill quotes before it spends", () => {
  const text = readFileSync(resolve(ROOT, "skills/crawl82-fix-seo/SKILL.md"), "utf8");
  assert.ok(text.indexOf("quote_crawl") < text.indexOf("Run start_crawl"));
  assert.ok(text.indexOf("dry_run true") < text.indexOf("run it only with approval"));
  assert.match(text, /explicit request/);
});

test("the workspace skill never mentions a spending call as an action", () => {
  const text = readFileSync(resolve(ROOT, "skills/crawl82-manage-workspace/SKILL.md"), "utf8");
  assert.doesNotMatch(text, /call (add_site|start_crawl|run_recipe)/);
});

test("the setup prompt snapshot, when present, keeps its safety promises", () => {
  const path = resolve(ROOT, "agent-setup/prompt.md");
  if (!existsSync(path)) return; // owned by the docs site; synced with npm run sync:agent-setup
  const shell = [...readFileSync(path, "utf8").matchAll(/```sh\n([\s\S]*?)\n```/g)].map((m) => m[1]).join("\n");
  assert.doesNotMatch(shell, /--key\b|Authorization:|auto.approve|dangerously/);
});
