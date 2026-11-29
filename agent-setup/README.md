# Agent setup

The instructions an agent follows to connect a user's client to Crawl82 live in
ONE source file, owned by the documentation site:

    apps/docs/public/agent-setup/prompt.md

It is published at https://crawl82.com/docs/agent-setup/prompt.md and
detects the user's client, picks one installation route, never asks for a
password or key in chat, and verifies the account without spending credits.

This folder does not duplicate it. `npm run sync:agent-setup` copies the source
into `agent-setup/prompt.md` as a snapshot, so a standalone clone and the
release ZIPs carry it; build includes the snapshot when present, and
`npm run validate` fails if the snapshot drifted from the source while both
live in the same checkout.

If this folder becomes its own repository, run the sync once before splitting,
then treat the snapshot as the source of truth there, or keep re-syncing from
the docs site. Never edit the snapshot and the docs copy independently.
