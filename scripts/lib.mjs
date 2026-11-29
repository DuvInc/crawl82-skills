// Shared helpers for generate, validate and build. Plain Node, no framework.
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";

export const ROOT = resolve(import.meta.dirname, "..");

/** The guides every skill carries a copy of, so each skill stands alone. */
export const SHARED_FILES = ["connection.md", "methods.md"];

export function readJson(root, path) {
  return JSON.parse(readFileSync(resolve(root, path), "utf8"));
}

export function skillNames(config) {
  return config.skills.map((skill) => skill.name);
}

/**
 * Fills {{placeholder}} tokens in a shared guide from packaging/config.json, so
 * the brand lives in one file. An unknown token throws instead of shipping.
 */
export function render(template, config) {
  const values = {
    displayName: config.displayName,
    serverName: config.serverName,
    endpoint: config.endpoint,
    apiBase: config.apiBase,
    website: config.website,
    support: config.support,
    cliPackage: config.cli.package,
    cliBin: config.cli.bin,
    cliVersion: config.cli.version,
  };
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in values)) throw new Error("Unknown placeholder {{" + key + "}}");
    return values[key];
  });
}

export function renderedShared(root, config, file) {
  return render(readFileSync(resolve(root, "shared", file), "utf8"), config);
}

/** Every file under a directory, sorted, relative. Symlinks are refused. */
export function walk(root, base = "") {
  const result = [];
  for (const name of readdirSync(resolve(root, base)).sort()) {
    const rel = base ? base + "/" + name : name;
    const stat = lstatSync(resolve(root, rel));
    if (stat.isSymbolicLink()) throw new Error("Symlinks are not allowed: " + rel);
    if (stat.isDirectory()) result.push(...walk(root, rel));
    else if (stat.isFile()) result.push(rel);
  }
  return result;
}

export function skillHeader(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) throw new Error("Missing YAML frontmatter");
  return parse(match[1]);
}
