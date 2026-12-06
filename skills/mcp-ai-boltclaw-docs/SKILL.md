# Bolt Claw documentation

Search and read the Bolt Claw API documentation. Read-only, and no key needed.

Hosted MCP server `https://boltclaw.ai/docs/mcp-server`, listed in the official MCP registry as `ai.boltclaw/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Bolt Claw documentation** (`search.docs_search.search`): Find documentation pages about a subject. Returns an id, a title, a URL and a matching line for each hit, best first. Pass the id to `fetch` to read the page.
