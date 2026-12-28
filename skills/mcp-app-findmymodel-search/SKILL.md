# FindMyModel

Compare AI models and estimate task costs from public data. Read-only.

Hosted MCP server `https://findmymodel.app/mcp`, listed in the official MCP registry as `app.findmymodel/search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an AI model** (`data.search_find_model.search`): Look up AI models in FindMyModel's checked list by model name, id or company. Returns API prices per 1M tokens, context window and other facts, each with its official source and the date it was checked. Matches are listed A to Z, not ranked.
