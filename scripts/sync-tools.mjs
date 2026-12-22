// The table of operations (shared/methods.md) and the tool names the tests check against come from the published
// OpenAPI contract, so a tool added or renamed is never written by hand here. `--check` fails on drift.
//   npm run sync:tools
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ROOT, readJson } from "./lib.mjs";

const config = readJson(ROOT, "packaging/config.json"), url = config.apiBase.replace(/\/v1$/, "") + "/openapi.json";
const res = await fetch(url);
if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
const { paths } = await res.json();
const rows = [], tools = [];
for (const [path, methods] of Object.entries(paths)) for (const [method, op] of Object.entries(methods)) {
  const { cli, mcp } = op["x-surface-coverage"] ?? {};
  if (!cli && !mcp) continue;
  if (mcp) tools.push(mcp);
  rows.push(`| ${op.summary} | ${mcp ? `\`${mcp}\`` : "none"} | ${cli ? `\`${cli.replace(new RegExp(`^${config.cli.bin} `), "")}\`` : "none"} | \`${method.toUpperCase()} ${path.replace(/^\/v1/, "").replace(/\{(\w+?)_id\}/g, "{$1}")}\` |`);
}
const file = resolve(ROOT, "shared/methods.md"), before = readFileSync(file, "utf8");
const marks = /(<!-- operations:start[^\n]*-->\n)[\s\S]*(<!-- operations:end -->)/;
if (!marks.test(before)) throw new Error("shared/methods.md lost its operations markers");
const next = before.replace(marks, (_, a, b) => `${a}| What | MCP tool | CLI | REST |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n${b}`);
const list = resolve(ROOT, "packaging/tools.json"), names = JSON.stringify([...new Set(tools)].sort(), null, 1) + "\n";
if (process.argv.includes("--check")) {
  let known = ""; try { known = readFileSync(list, "utf8"); } catch {}
  if (next !== before || names !== known) throw new Error("The operations moved: run npm run sync:tools, then npm run generate.");
} else { writeFileSync(file, next); writeFileSync(list, names); }
console.log(`${rows.length} operations, ${tools.length} MCP tools, from ${url}`);
