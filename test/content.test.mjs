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

// The server's tools, from the published contract (npm run sync:tools). A skill that names another one sends an
// agent to call something that does not exist (an earlier version named task tools that never existed).
const TOOLS = JSON.parse(readFileSync(resolve(ROOT, "packaging/tools.json"), "utf8"));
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
  const pattern = /\b(?:ask|get|list|create|update|delete|run|suggest|cancel|send|add|start|quote|set|describe|query|search|control|verify|notify|check|audit|plan|define|route|generate|score|detect|find|diagnose|analyze|cluster|discover|build|snapshot|data|update|suggest)_[a-z_]+\b/g;
  for (const skill of config.skills) {
    const text = walk(resolve(ROOT, "skills", skill.name)).filter((f) => f.endsWith(".md"))
      .map((f) => readFileSync(resolve(ROOT, "skills", skill.name, f), "utf8")).join("\n");
    for (const [name] of text.matchAll(pattern)) {
      if (["dry_run", "run_id", "next_cursor", "credit_balance", "max_urls", "max_credits", "expected_revision", "force_refresh", "change_summary", "url_pattern", "all_urls", "accept_quote", "not_checked"].includes(name)) continue;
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
  const text = readFileSync(resolve(ROOT, "skills/crawl82-fix-seo/SKILL.md"), "utf8").replace(/\s+/g, " ");
  assert.match(text, /20 credits or less needs no confirmation/);
  assert.match(text, /Ask once before a run over 20 credits/);
  assert.match(text, /confirm_required/);
  assert.match(text, /budget the user gives always wins/i);
  assert.ok(text.indexOf("quote_crawl") < text.indexOf("waits for the user's approval"));
  assert.match(text, /add_site` only on the user's\s+explicit request/);
  assert.match(text, /get_skill/);
});

test("each skill names the terminal command as a way in, in its description and its first step", () => {
  // 2026-12-22: with the CLI and the skill installed, three agents of three looked for MCP tools only.
  for (const { name } of config.skills) {
    const text = readFileSync(resolve(ROOT, "skills", name, "SKILL.md"), "utf8");
    assert.match(text.match(/^description: .*$/m)[0], /`crawl82` command in the terminal/, name);
    assert.match(text, /`crawl82 account`/, name);
  }
});

test("the fix skill names only guides that exist", () => {
  const GUIDES = ["ai-visibility", "choosing-pages", "content-plan", "full-audit", "grow-clicks", "page-review", "ship-and-verify", "technical-health", "traffic-drop"];
  const text = readFileSync(resolve(ROOT, "skills/crawl82-fix-seo/SKILL.md"), "utf8");
  const named = [...text.matchAll(/^\|[^|]+\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
  assert.deepEqual([...new Set(named)].sort(), GUIDES);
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
