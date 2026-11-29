# Schema provenance

These unmodified JSON schemas are vendored from:

- https://agent-plugins.org/schemas/1.0.0/plugin.schema.json
- https://agent-plugins.org/schemas/1.0.0/mcp.schema.json

They validate portable package structure, so `npm run check` needs no network
for them. Additional host and skill checks live in scripts/validate.mjs.
Claude's native validator remains the authoritative check for its manifest and
marketplace. Refresh the schemas deliberately, and record the date here, when
the package targets a different standard version; do not fetch mutable schemas
during every build.
