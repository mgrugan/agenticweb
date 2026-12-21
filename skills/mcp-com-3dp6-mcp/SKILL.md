# 3dp6

Request a 3D-printing quote for a user, and use free drawer, Gridfinity and pegboard generators.

Hosted MCP server `https://3dp6.com/mcp`, listed in the official MCP registry as `com.3dp6/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **generators_discover** (`tools.mcp_generators_discover.get`): List the free public generators, exact configuration schema, supported versions, formats and limits. All dimensions are millimetres; physical fit is untested.
- **generators_presets** (`tools.mcp_generators_presets.get`): Search curated presets by family, category or purpose, with bounded pagination.
- **How to request a quote for the user** (`tools.mcp_get_quote_request_guide.get`): Read this before asking the user anything. Returns the questions to ask, the rules (read the email address back, get the user's approval, never invent a field) and what 3dp6 does not make. Read-only; sends nothing.
