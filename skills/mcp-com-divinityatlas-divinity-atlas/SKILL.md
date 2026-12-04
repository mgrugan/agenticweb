# Divinity Atlas

World religions, deities and esoteric systems for AI agents: entities and sourced facts.

Hosted MCP server `https://mcp.divinityatlas.com/mcp`, listed in the official MCP registry as `com.divinityatlas/divinity-atlas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **listAtlases** (`tools.divinity_atlas_listatlases.get`): Every atlas of the Interactive Atlas family (Divinity Atlas, Science Atlas, Political Atlas and the rest): its key for the other tools' atlas argument, its name, its tagline and its public address.
- **search** (`tools.divinity_atlas_search.search`): Search one atlas's public entries (deities, practices, texts, people, places, ideas and so on) by name or words, the same search as the atlas's own search page. Each result has its id, name, type, a short snippet and the canonical public url to cite.
