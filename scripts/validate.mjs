// Structure and safety checks. Offline: the official manifest schemas are
// vendored in packaging/schemas, see the README there.
import { readFileSync, existsSync } from "node:fs";
import { resolve, relative, dirname, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import { ROOT, readJson, renderedShared, SHARED_FILES, skillHeader, skillNames, walk } from "./lib.mjs";

export { ROOT, walk, skillHeader };

const SECRET = /\/Users\/|crawl82_live_[A-Za-z0-9]{12,}|Bearer\s+[A-Za-z0-9_-]{24,}|sk-[A-Za-z0-9]{20,}/;
const SKILL_FILE = /\.(md|yaml|json|mjs)$/;

export function validateRepository(root = ROOT) {
  const config = readJson(root, "packaging/config.json");
  const { version } = readJson(root, "package.json");
  const names = skillNames(config);

  // Portable manifests against the vendored official schemas.
  const ajv = new Ajv2020({ allErrors: true });
  for (const [file, schema] of [["plugin.json", "plugin"], ["mcp.json", "mcp"]]) {
    const check = ajv.compile(readJson(root, "packaging/schemas/" + schema + ".schema.json"));
    if (!check(readJson(root, file))) throw new Error(file + ": " + JSON.stringify(check.errors));
  }

  // One identity, one version, one endpoint, no credential in any manifest.
  const manifest = readJson(root, "plugin.json");
  const claude = readJson(root, ".claude-plugin/plugin.json");
  if (manifest.version !== version || claude.version !== version) throw new Error("Host versions drifted");
  for (const file of ["mcp.json", ".mcp.json"]) {
    const server = readJson(root, file).mcpServers[config.serverName];
    if (!server || server.url !== config.endpoint || server.headers) {
      throw new Error("Wrong MCP origin or bundled headers in " + file);
    }
  }
  const extension = manifest.extensions["com.openai"];
  if (extension.apps || extension.hooks) throw new Error("Submission archive cannot include app references or hooks");
  for (const field of ["composerIcon", "logo"]) {
    const path = extension.interface[field];
    if (!path?.startsWith("./") || path.includes("..")) throw new Error("Unsafe asset path");
    readFileSync(resolve(root, path));
  }

  for (const name of names) {
    const dir = resolve(root, "skills", name);
    const text = readFileSync(resolve(dir, "SKILL.md"), "utf8");
    const front = skillHeader(text);
    if (front.name !== name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
      throw new Error("Invalid skill name " + name);
    }
    if (!name.startsWith(config.name + "-")) throw new Error("Skill " + name + " must start with " + config.name + "-");
    if (typeof front.description !== "string" || !front.description.trim() || front.description.length > 1024) {
      throw new Error("Invalid description " + name);
    }
    if (!/\bUse\b[\s\S]*\bnot\b/i.test(front.description)) {
      throw new Error("Description must say when to use the skill and when not to: " + name);
    }
    if (front["allowed-tools"]) throw new Error("No permission pre-approvals in public skills");
    if (text.split("\n").length > 500) throw new Error("Skill instructions must stay concise");
    for (const file of SHARED_FILES) {
      if (readFileSync(resolve(dir, "references", file), "utf8") !== renderedShared(root, config, file)) {
        throw new Error("Shared reference drift " + name + "/" + file);
      }
    }
    for (const file of walk(dir)) {
      if (!SKILL_FILE.test(file)) continue;
      const full = resolve(dir, file);
      const content = readFileSync(full, "utf8");
      if (SECRET.test(content)) throw new Error("Private path or literal credential in " + name + "/" + file);
      if (content.includes("—")) throw new Error("Customer copy contains an em dash: " + file);
      if (content.includes("{{")) throw new Error("Unresolved placeholder in " + name + "/" + file);
      for (const [, link] of content.matchAll(/\]\(([^)]+)\)/g)) {
        if (link.includes("://") || link.startsWith("#")) continue;
        const target = resolve(dirname(full), link.split("#")[0]);
        const rel = relative(dir, target);
        if (isAbsolute(rel) || rel === ".." || rel.startsWith("../")) throw new Error("Reference escapes skill: " + link);
        readFileSync(target);
      }
    }
  }

  // The setup prompt is owned by the docs site. A snapshot, when present, must
  // match it while both live in the same checkout (before a repository split).
  const snapshot = resolve(root, "agent-setup/prompt.md");
  const source = resolve(root, "../apps/docs/public/agent-setup/prompt.md");
  if (existsSync(snapshot) && existsSync(source) && readFileSync(snapshot, "utf8") !== readFileSync(source, "utf8")) {
    throw new Error("agent-setup/prompt.md drifted from apps/docs/public/agent-setup/prompt.md: run npm run sync:agent-setup");
  }

  return { skills: names.length, version };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(validateRepository()));
}
