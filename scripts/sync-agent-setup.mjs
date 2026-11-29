// The setup prompt is owned by the docs site; this keeps the committed snapshot in step with it.
import { writeFileSync } from "node:fs";

const url = "https://crawl82.com/docs/agent-setup/prompt.md";
const res = await fetch(url);
if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
writeFileSync(new URL("../agent-setup/prompt.md", import.meta.url), await res.text());
console.log(`agent-setup/prompt.md synced from ${url}`);
