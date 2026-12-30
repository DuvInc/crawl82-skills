---
name: crawl82-ai-visibility
description: "Measure whether ChatGPT, Perplexity, Gemini and Google AI Overviews name a brand or cite its website, who they name instead, and what stops AI crawlers from reading it, with Crawl82. Use for AI search, GEO, AEO, llms.txt, \"make ChatGPT recommend us\", \"are we cited by AI\". Not for classic Google rankings (crawl82-grow-clicks)."
license: MIT
---

# Get cited by AI engines

> Crawl82 reads the site and never edits it. Its tools are in this session (call `get_account` first), or in the terminal: run `crawl82 account`, the [commands](references/commands.md) match the tools. One of the two is enough. Neither answers: [connection](references/connection.md).
> Reads, quotes and dry runs are free. Once the person asked for the job, a run of 20 credits or less needs no confirmation; say at the end what you spent. Above, the dry run answers `confirm_required` (`requires_confirmation` for a `data_` tool): ask, and wait for the yes. A budget the person gives always wins. How to check, spend and report: [working](references/working.md).

1. Free: `get_site_identity`. Empty: run `generate_site_identity` (typically 7 credits): it writes the buyer questions every AI check uses, saved only with `sites:write` (`saved: true`). Without it, say the AI check falls back to Search Console queries.
2. Free: `get_ai_visibility`. Prompts that name the site are counted apart (`branded`): AI names it there because the question did, so report them apart. Prompts tracked: read it, then `get_prompt_answers` on the weakest prompts. None tracked: `suggest_prompts`, propose the list to the person, `add_tracked_prompts` (included in the plan) so the weekly tracking starts.
3. `check_ai_citations` (up to 40 credits on ten prompts, one snapshot now): who each engine names for each buyer question. Its dry run answers `confirm_required: true`: ask the person, wait for the yes, then run it with the dry run's `expected_revision` and `max_credits`.
4. What AI crawlers read: `check_js_visibility` (up to 8 URLs a run) on one page per template, pricing first (AI bots do not run JavaScript), and `build_llms_txt` (1 credit).
5. Why competitors win: `find_link_gap` (sites that cite competitors, not you) and `audit_content_proof` (claims with no proof, which AI answers skip).

Report: visibility per engine without the branded prompts, the brands named instead, the pages AI crawlers cannot read, and the changes: server-render what is hidden, pages answering each buyer question, comparison pages, an llms.txt, where to earn mentions.
