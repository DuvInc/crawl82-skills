# Directory submissions

This package can be installed from source before it is listed in a directory.
A built package is not an approved marketplace listing.

## OpenAI

Upload the portable crawl82-openai ZIP through the Plugins portal, with the remote
MCP integration included from the start. It contains plugin.json, mcp.json, the
skills and the product branding. It has no app-ID reference or hooks.

Complete publisher verification, OAuth connection setup, domain challenge and
reviewer access in the portal. Never commit reviewer passwords or tokens. A
demo workspace must contain synthetic data and enough credits for the reviewer.
Supply real screenshots and a real demo URL when asked; never fabricated ones.
Use the evals and the actual results recorded in VALIDATION.md; do not claim
unrun cases passed.

## Claude

Submit the public repository as a plugin bundle and register its remote MCP
connector through the directory flow. The Claude manifest references the same
skills and canonical MCP URL. Test the install and OAuth flow for the surfaces
you advertise. CLI manifest validation is not a Desktop or mobile UI test.

Account and publisher identity, directory attestations and review acceptance
are portal-specific. Track the listing status independently of releases.

## Release checklist

- npm ci; npm run check; native Claude validation.
- Review package contents and SHA256SUMS.
- Record the exact source commit and CLI compatibility.
- Verify the public install command from an isolated environment.
- Use a dedicated reviewer workspace before submitting private-data tools.
- Get the publisher's final approval before submitting attestations.

Official references:
https://developers.openai.com/plugins/build/plugins
https://developers.openai.com/plugins/deploy/submission
https://claude.com/docs/directory/publish
