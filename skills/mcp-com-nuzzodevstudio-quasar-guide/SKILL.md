# Quasar product guide

Read-only guide to Quasar, the AI-agent-first project management tool. No sign-in needed.

Hosted MCP server `https://guide.quasar.nuzzodevstudio.com/mcp`, listed in the official MCP registry as `com.nuzzodevstudio/quasar-guide`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Guide index** (`shopping.quasar_guide_index.get`): Every chapter of the guide with a summary of what it answers, its outline and its URL. Call this first, then choose chapters by their summaries.
- **Search the guide** (`shopping.quasar_guide_search.search`): Find chapters and sections of the guide by words as written. Returns ids for `fetch`, titles and URLs; with few matches it also returns the chapters, to choose from.
