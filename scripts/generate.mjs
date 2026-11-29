// Writes every generated file from packaging/config.json, package.json and
// shared/. Never edit the outputs by hand: change the source and run this.
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { ROOT, readJson, renderedShared, SHARED_FILES } from "./lib.mjs";

const config = readJson(ROOT, "packaging/config.json");
const { version } = readJson(ROOT, "package.json");

const json = (path, value) => {
  mkdirSync(resolve(ROOT, path, ".."), { recursive: true });
  writeFileSync(resolve(ROOT, path), JSON.stringify(value, null, 2) + "\n");
};

const identity = {
  name: config.name,
  version,
  description: config.description,
  author: { name: config.author, url: config.website },
  homepage: config.homepage,
  repository: config.repository,
  license: "MIT",
  keywords: config.keywords,
};

// The portable manifest, with the OpenAI listing metadata under its extension.
json("plugin.json", {
  $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  ...identity,
  extensions: {
    "com.openai": {
      interface: {
        displayName: config.displayName,
        shortDescription: config.shortDescription,
        longDescription: config.description,
        developerName: config.author,
        category: config.category,
        capabilities: ["Read", "Write"],
        websiteURL: config.website,
        privacyPolicyURL: config.privacy,
        termsOfServiceURL: config.terms,
        defaultPrompt: config.defaultPrompts,
        composerIcon: "./assets/icon.png",
        logo: "./assets/logo.png",
      },
    },
  },
});

// The same remote server, spelled for each host family. Never any header or key.
json("mcp.json", {
  $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  mcpServers: { [config.serverName]: { type: "streamable-http", url: config.endpoint } },
});
json(".mcp.json", {
  mcpServers: { [config.serverName]: { type: "http", url: config.endpoint } },
});
json(".claude-plugin/plugin.json", {
  ...identity,
  displayName: config.displayName,
  mcpServers: "./.mcp.json",
});
json(".claude-plugin/marketplace.json", {
  name: config.marketplace,
  description: config.shortDescription,
  owner: { name: config.author },
  plugins: [{ name: config.name, source: "./", description: config.description, version }],
});
json("packaging/claude-directory.json", {
  displayName: config.displayName,
  documentationUrl: config.homepage,
  supportUrl: config.support,
  privacyPolicyUrl: config.privacy,
  termsOfServiceUrl: config.terms,
  icon: "assets/icon.png",
});

// Shared guides are copied into each skill, and each skill gets its OpenAI file.
for (const skill of config.skills) {
  const base = resolve(ROOT, "skills", skill.name);
  mkdirSync(resolve(base, "references"), { recursive: true });
  mkdirSync(resolve(base, "agents"), { recursive: true });
  for (const file of SHARED_FILES) {
    writeFileSync(resolve(base, "references", file), renderedShared(ROOT, config, file));
  }
  const yaml = [
    "interface:",
    "  display_name: " + JSON.stringify(skill.displayName),
    "  short_description: " + JSON.stringify(skill.shortDescription),
    "  default_prompt: " + JSON.stringify("Use $" + skill.name + " for this " + config.displayName + " workflow."),
    "dependencies:",
    "  tools:",
    "    - type: mcp",
    "      value: " + config.serverName,
    "      description: " + JSON.stringify(config.displayName + " site, crawl, fix and recipe tools"),
    "      transport: streamable_http",
    "      url: " + JSON.stringify(config.endpoint),
    "",
  ].join("\n");
  writeFileSync(resolve(base, "agents/openai.yaml"), yaml);
}

console.log("Generated host manifests and shared references for " + config.skills.length + " skills.");
