import { test, before } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, mkdtempSync, cpSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { validateRepository, walk, ROOT } from "../scripts/validate.mjs";

const config = JSON.parse(readFileSync(resolve(ROOT, "packaging/config.json"), "utf8"));
const pkg = JSON.parse(readFileSync(resolve(ROOT, "package.json"), "utf8"));
const names = config.skills.map((skill) => skill.name);
const build = () => execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: ROOT });
const copyOf = () => {
  const dir = mkdtempSync(join(tmpdir(), "skills-copy-"));
  cpSync(ROOT, dir, { recursive: true, filter: (path) => !/(^|\/)(node_modules|dist|\.git)(\/|$)/.test(path) });
  return dir;
};

before(() => build());

test("portable and Claude manifests validate and share one identity", () =>
  assert.deepEqual(validateRepository(), { skills: names.length, version: pkg.version }));

test("archives contain only publishable files and every skill reference", () => {
  const output = execFileSync(
    "python3",
    ["-c", 'import pathlib,zipfile,json,sys\nr=pathlib.Path(sys.argv[1])\nprint(json.dumps({p.name:zipfile.ZipFile(p).namelist() for p in r.glob("*.zip")}))', resolve(ROOT, "dist")],
    { encoding: "utf8" },
  );
  const packages = JSON.parse(output);
  assert.equal(Object.keys(packages).length, names.length + 2);
  for (const [name, entries] of Object.entries(packages)) {
    assert.ok(entries.length > 1);
    assert.ok(entries.every((p) => !p.startsWith("/") && !p.split("/").includes("..")));
    assert.ok(entries.every((p) => !/(^|\/)(node_modules|\.git|\.env|evals|shared)(\/|$)/.test(p)));
    const bundle = name.startsWith(config.name + "-openai") || name.startsWith(config.name + "-claude");
    if (name.startsWith(config.name + "-openai")) {
      assert.ok(entries.includes("plugin.json") && entries.includes("mcp.json"));
      assert.ok(!entries.includes(".mcp.json") && !entries.some((p) => p.startsWith(".claude-plugin/")));
    }
    if (name.startsWith(config.name + "-claude")) {
      assert.ok(entries.includes(".claude-plugin/plugin.json") && entries.includes(".mcp.json"));
      assert.ok(!entries.includes("plugin.json"));
    }
    const skills = bundle ? names : [name.slice(0, -("-" + pkg.version + ".zip").length)];
    for (const skill of skills) {
      const prefix = bundle ? "skills/" + skill + "/" : skill + "/";
      assert.ok(entries.includes(prefix + "SKILL.md"));
      assert.ok(entries.includes(prefix + "references/connection.md"));
      assert.ok(entries.includes(prefix + "references/methods.md"));
    }
  }
});

test("catalog digests bind every file to the exact distributed skill bytes", () => {
  const catalog = JSON.parse(readFileSync(resolve(ROOT, "dist/skills-catalog.json"), "utf8"));
  assert.equal(catalog.skills.length, names.length);
  for (const skill of catalog.skills) {
    assert.equal(skill.resources.length, walk(resolve(ROOT, "skills", skill.frontmatter.name)).length);
    for (const resource of skill.resources) {
      const bytes = readFileSync(resolve(ROOT, "skills", resource.uri.replace("skill://" + config.name + "/", "")));
      assert.equal(resource.size, bytes.length);
      assert.equal(resource.digest, "sha256:" + createHash("sha256").update(bytes).digest("hex"));
    }
  }
});

test("two builds produce identical archive bytes", () => {
  const files = walk(resolve(ROOT, "dist"));
  const first = Object.fromEntries(files.map((f) => [f, readFileSync(resolve(ROOT, "dist", f))]));
  build();
  for (const f of files) assert.deepEqual(readFileSync(resolve(ROOT, "dist", f)), first[f], f);
});

test("every relative Markdown link resolves inside its distributed archive", () => {
  const program =
    'import pathlib,zipfile,json,re,posixpath,sys\nroot=pathlib.Path(sys.argv[1])\nerrors=[]\nfor archive in root.glob("*.zip"):\n with zipfile.ZipFile(archive) as z:\n  names=set(z.namelist())\n  for name in names:\n   if not name.endswith(".md"): continue\n   for link in re.findall(r"\\]\\(([^)]+)\\)",z.read(name).decode()):\n    if "://" in link or link.startswith("#"): continue\n    target=posixpath.normpath(posixpath.join(posixpath.dirname(name),link.split("#")[0]))\n    if target not in names: errors.append(archive.name+":"+name+" -> "+link)\nprint(json.dumps(errors))';
  assert.deepEqual(JSON.parse(execFileSync("python3", ["-c", program, resolve(ROOT, "dist")], { encoding: "utf8" })), []);
});

test("rejects a link that escapes the skill archive", () => {
  const dir = copyOf();
  try {
    const file = resolve(dir, "skills", names[0], "SKILL.md");
    writeFileSync(file, readFileSync(file, "utf8") + "\n[private](../../../../outside.md)\n");
    assert.throws(() => validateRepository(dir), /escapes skill/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("refuses generated guidance that differs from the shared source", () => {
  const dir = copyOf();
  try {
    writeFileSync(resolve(dir, "skills", names[0], "references/connection.md"), "stale guidance");
    assert.throws(() => validateRepository(dir), /Shared reference drift/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("refuses a skill description that does not say when not to use it", () => {
  const dir = copyOf();
  try {
    const file = resolve(dir, "skills", names[0], "SKILL.md");
    writeFileSync(file, readFileSync(file, "utf8").replace(/^description: .*$/m, "description: Does things."));
    assert.throws(() => validateRepository(dir), /when to use/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
