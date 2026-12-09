# Calaf Seed Tools

Author and validate Calaf workspace seeds against the app's real importer. No account needed.

Hosted MCP server `https://calaf.ai/api/mcp`, listed in the official MCP registry as `ai.calaf/seeds`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the Calaf seed file format** (`tools.seeds_get_seed_format.get`): Returns the complete specification (markdown) for calaf_seed: 1 JSON documents — the format to follow when a user asks for a Calaf seed. Read it before authoring; then check your draft with validate_seed.
