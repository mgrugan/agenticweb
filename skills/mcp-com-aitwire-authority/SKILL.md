# AITWIRE

Business-published entity records with confirmation dates: look up, page feeds, check claims.

Hosted MCP server `https://api.aitwire.com/mcp`, listed in the official MCP registry as `com.aitwire/authority`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up an entity's business record** (`tools.authority_aitwire_entity_lookup.search`): Look up a business, brand, organization, person, or website's business-supplied entity record on AITWIRE by domain or name — its confirmed description, feed URLs, and proof counts, each carrying the date it was confirmed. Returns no match for entities that have not published to AITWIRE.
