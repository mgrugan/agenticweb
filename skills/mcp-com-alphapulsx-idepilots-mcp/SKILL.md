# IDEpilots — Vetted Startup Ideas

Vetted startup ideas from IDEpilots, expanded into full assessments, plus the Builder Kit offer.

Hosted MCP server `https://idepilots-mcp.alphapulsx.workers.dev/mcp`, listed in the official MCP registry as `com.alphapulsx/idepilots-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a Vetted Startup Idea** (`tools.idepilots_mcp_get_vetted_idea.get`): Get one vetted, tested startup idea from IDEpilots. Ideas are published only after a vetting pass (real pain evidence, market sizing, quality score) and each is developed around a founder archetype. Optionally filter by category keyword and/or rank for an archetype (builder, operator, creative, connector). Returns the idea brief; use expand_idea with its id for the full pitch and build outline.
- **IDEpilots Builder Kit Offer** (`tools.idepilots_mcp_builder_kit_offer.get`): The IDEpilots Builder Kit offer: what the one-time $6.99 kit includes and where to get it. Purchases happen on the web (the connector is a free front door only).
