# Clair

Sell-side agent for retail: one typed waitlist transaction plus read-only machine manifests.

Hosted MCP server `https://www.meetclair.co/api/mcp`, listed in the official MCP registry as `co.meetclair/clair`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the signup schema** (`tools.clair_get_signup_schema.get`): Returns the authoritative JSON schema, required fields and privacy terms for the waitlist transaction (exactly what GET /api/signup returns). Read this before joining.
