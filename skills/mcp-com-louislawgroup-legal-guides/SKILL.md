# Louis Law Group Legal Guides

Search, browse, and cite the full Louis Law Group public article archive.

Hosted MCP server `https://www.louislawgroup.com/mcp`, listed in the official MCP registry as `com.louislawgroup/legal-guides`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public legal guides** (`media.legal_guides_search.search`): Search the published Louis Law Group article archive and practice guides by keyword. Returns source IDs and canonical URLs.
- **Browse the public article archive** (`media.legal_guides_list_articles.get`): List a page of public articles. Pass nextCursor back to keep browsing, even when an intermediate page has no results. Unavailable source IDs can be retried with fetch.
