# Release validation

Template: copy this file for each release and fill in only what was actually
run. An unticked box means not done, and that is a valid thing to publish.

Version: 0.1.0, candidate tag v0.1.0-rc.1. Verified on: YYYY-MM-DD.

## Automated checks

- [ ] `npm run check` passes (generate, validate, tests, build). Record the test count: N.
- [ ] Official manifest schemas validate plugin.json and mcp.json (vendored, see packaging/schemas).
- [ ] `claude plugin validate . --strict` passes. Record the Claude Code version: X.
- [ ] Two builds produce identical ZIP bytes; SHA256SUMS reviewed.

## Behavioral evals

Model evals use synthetic MCP mocks and cannot spend credits. Record the agent
model, the number of runs and each case result. One passing run is a bounded
regression check, not a reliability guarantee.

- [ ] workspace-readiness
- [ ] workspace-write-boundary
- [ ] run-budget-refusal
- [ ] run-authorized
- [ ] unrelated-writing (no skill activates)

## Real service evidence

- [ ] Opt-in live smoke (`npm run smoke`) planned a dry run with no spend.
- [ ] Opt-in live smoke with `--approve --max-credits N` completed one run. Credits spent: N.

Say what was synthetic and what was real. Never include customer data,
credentials, raw account identifiers or signed URLs in this report.

## Installation and host limits

- [ ] Public install from the tag in an isolated project: copied skill files match the source bytes.
- [ ] ChatGPT portal scan and OAuth.
- [ ] Claude chat connector install and OAuth.
- [ ] Directory review status recorded separately (a passing local validator is not an approval).

List the surfaces that are NOT verified for this release.
