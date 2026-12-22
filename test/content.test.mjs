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
  "list_recipes", "run_recipe", "get_recipe_run", "list_skills", "get_skill", "plan_review",
  "quote_audit", "start_audit", "list_audits", "get_audit", "list_audit_files", "read_audit_file",
];
const RECIPES = [
  "check_js_visibility", "audit_page_speed", "plan_structured_data", "check_preview_url",
  "check_redirect_map", "audit_indexation_health", "notify_search_engines", "audit_bot_logs",
  "audit_vertical_seo", "audit_anchor_quality", "define_official_anchors",
  "route_traffic_to_money_pages", "plan_page_links", "generate_site_identity",
  "score_business_fit", "audit_content_proof", "audit_content_quality", "detect_cannibalization",
  "find_zombie_pages", "detect_duplicates", "diagnose_ctr_gap", "audit_keyword_angle",
  "analyze_serp_gap", "cluster_keywords_serp", "diagnose_traffic_drop", "verify_fix_impact",
  "discover_new_page_opportunities", "build_page_brief", "build_focus_page_plan",
  "find_broken_backlinks", "snapshot_authority", "find_link_gap", "check_ai_citations",
  "build_llms_txt", "ask_pages",
];

test("skills name only MCP tools and recipes that exist", () => {
  const known = new Set([...TOOLS, ...RECIPES]);
  const pattern = /\b(?:ask|get|list|create|update|delete|run|suggest|cancel|send|add|start|quote|set|describe|query|search|control|verify|notify|check|audit|plan|define|route|generate|score|detect|find|diagnose|analyze|cluster|discover|build|snapshot)_[a-z_]+\b/g;
  for (const skill of config.skills) {
    const text = walk(resolve(ROOT, "skills", skill.name)).filter((f) => f.endsWith(".md"))
      .map((f) => readFileSync(resolve(ROOT, "skills", skill.name, f), "utf8")).join("\n");
    for (const [name] of text.matchAll(pattern)) {
      if (["dry_run", "run_id", "next_cursor", "credit_balance", "max_urls", "max_credits", "expected_revision", "force_refresh", "change_summary"].includes(name)) continue;
      assert.ok(known.has(name), skill.name + " mentions unknown tool or recipe " + name);
    }
  }
});

test("skills never call any recipe free", () => {
  for (const skill of config.skills) {
    const text = walk(resolve(ROOT, "skills", skill.name)).filter((f) => f.endsWith(".md"))
      .map((f) => readFileSync(resolve(ROOT, "skills", skill.name, f), "utf8")).join("\n");
    assert.doesNotMatch(text, /\bfree recipes?\b/i, skill.name + " must not claim free recipes exist");
    for (const recipe of RECIPES) {
      const nearFree = new RegExp(`(?:\\bfree\\b[^.\\n]{0,40}\\b${recipe}\\b|\\b${recipe}\\b[^.\\n]{0,40}\\bfree\\b)`, "i");
      assert.doesNotMatch(text, nearFree, skill.name + " must not describe " + recipe + " as free");
    }
  }
});

test("the mock catalogue is the real tool list", () => {
  const mocked = JSON.parse(readFileSync(resolve(ROOT, "evals/mocks/crawl82/_tools.json"), "utf8")).tools.map((t) => t.name);
  for (const name of mocked) assert.ok(TOOLS.includes(name), "mock of unknown tool " + name);
});

test("the fix skill states the server's spending rule and quotes crawls", () => {
  // The rule Crawl82's MCP server sends in its instructions (2026-12-12): small runs go without asking once the
  // user asked for the job, larger ones and crawls that spend credits wait for approval, a user's budget wins.
  const text = readFileSync(resolve(ROOT, "skills/crawl82-fix-seo/SKILL.md"), "utf8");
  assert.match(text, /20 credits or less needs no confirmation/);
  assert.match(text, /Ask once before a run over 20 credits/);
  assert.match(text, /confirm_required/);
  assert.match(text, /budget the user gives always wins/i);
  assert.ok(text.indexOf("quote_crawl") < text.indexOf("waits for the user's approval"));
  assert.match(text, /explicit request/);
  assert.match(text, /get_skill/);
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
