// Read-only smoke against a real workspace, through the user's already signed-in
// CLI: the account, the sites, the first site's brief and a crawl quote. It never
// crawls or runs a recipe, so it spends nothing.
//   npm run smoke
import { readJson, ROOT } from "./lib.mjs";
import { execFileSync } from "node:child_process";

const config = readJson(ROOT, "packaging/config.json");
const cli = (args) =>
  JSON.parse(execFileSync(config.cli.bin, ["--json", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }));

const account = cli(["account"]);
console.log(JSON.stringify({ workspace: account.workspace?.slug, plan: account.workspace?.plan, credit_balance: account.credit_balance }));

const { sites } = cli(["sites", "list"]);
if (!sites.length) {
  console.log(JSON.stringify({ sites: 0, note: "Add a site in the app or with crawl82 sites add to go further." }));
  process.exit(0);
}
const site = sites[0];
const brief = cli(["brief", site.id, "--limit", "3"]);
const quote = cli(["crawls", "quote", site.id]);
console.log(JSON.stringify({ site: site.id, actions: brief.action_ids?.length ?? 0, can_crawl: quote.can_start, credits_if_crawled: quote.credits?.max }));
