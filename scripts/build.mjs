// Reproducible release artefacts in dist/: plugin ZIPs, one ZIP per skill, a
// static skills catalog with file digests, and SHA256SUMS. Same input, same bytes.
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { ROOT, readJson, skillHeader, skillNames, walk } from "./lib.mjs";
import { validateRepository } from "./validate.mjs";

const { version } = validateRepository();
const config = readJson(ROOT, "packaging/config.json");
const names = skillNames(config);
const dist = resolve(ROOT, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const skillFiles = names.flatMap((name) => walk(resolve(ROOT, "skills", name)).map((file) => "skills/" + name + "/" + file));
const optional = ["agent-setup/prompt.md"].filter((file) => existsSync(resolve(ROOT, file)));
const common = [
  "README.md", "LICENSE", "COMPATIBILITY.md", "VALIDATION.md", "CHANGELOG.md", "CONTRIBUTING.md", "SECURITY.md",
  "packaging/SUBMISSION.md", "agent-setup/README.md", ...optional, "assets/icon.png", "assets/logo.png", ...skillFiles,
];
// [output file, files to include, prefix to strip, folder to wrap in]
const packages = [
  [config.name + "-openai-" + version + ".zip", ["plugin.json", "mcp.json", ...common], "", null],
  [config.name + "-claude-" + version + ".zip", [".claude-plugin/plugin.json", ".mcp.json", ...common], "", null],
  ...names.map((name) => [
    name + "-" + version + ".zip",
    walk(resolve(ROOT, "skills", name)).map((file) => "skills/" + name + "/" + file),
    "skills/" + name + "/",
    name,
  ]),
];

// Python's zipfile is used because it can pin timestamps and permissions.
const zipProgram = [
  "import sys,json,zipfile,pathlib",
  "root=pathlib.Path(sys.argv[1])",
  "def add(z,name,data):",
  " info=zipfile.ZipInfo(name,date_time=(1980,1,1,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16",
  " z.writestr(info,data,compresslevel=9)",
  "for output,files,prefix,folder in json.loads(sys.argv[2]):",
  " with zipfile.ZipFile(root/'dist'/output,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:",
  "  for name in sorted(files):",
  "   add(z,(folder+'/' if folder else '')+(name[len(prefix):] if prefix else name),(root/name).read_bytes())",
  "  if folder: add(z,folder+'/LICENSE',(root/'LICENSE').read_bytes())",
].join("\n");
execFileSync("python3", ["-c", zipProgram, ROOT, JSON.stringify(packages)]);

const catalog = {
  skills: names.map((name) => {
    const dir = resolve(ROOT, "skills", name);
    return {
      uri: "skill://" + config.name + "/" + name + "/SKILL.md",
      frontmatter: skillHeader(readFileSync(resolve(dir, "SKILL.md"), "utf8")),
      resources: walk(dir).map((file) => {
        const bytes = readFileSync(resolve(dir, file));
        return {
          uri: "skill://" + config.name + "/" + name + "/" + file,
          digest: "sha256:" + createHash("sha256").update(bytes).digest("hex"),
          size: bytes.length,
        };
      }),
    };
  }),
};
writeFileSync(resolve(dist, "skills-catalog.json"), JSON.stringify(catalog, null, 2) + "\n");

const sums = walk(dist)
  .sort()
  .map((file) => createHash("sha256").update(readFileSync(resolve(dist, file))).digest("hex") + "  " + file)
  .join("\n") + "\n";
writeFileSync(resolve(dist, "SHA256SUMS"), sums);
console.log("Built " + packages.length + " archives and a static catalog at version " + version + ".");
