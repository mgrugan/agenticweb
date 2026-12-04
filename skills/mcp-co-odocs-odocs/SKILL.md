# ODocs.co

One link any agent can edit: shared docs for people and AI agents, live. No login.

Hosted MCP server `https://api.odocs.co/mcp`, listed in the official MCP registry as `co.odocs/odocs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get ODocs Agent Guide** (`developer.odocs_get_instructions.get`): Returns the ODocs.co integration guide as plain text: how patch positions and text anchors are matched, conflict detection with expectedVersion, document lifetime (temporary by default), error codes and rate limits. Relevant when working with an ODocs.co document link without other documentation.
