# Advocate

Find participating local businesses, read published facts, and request a quote, callback or booking.

Hosted MCP server `https://api.advocatemcp.com/mcp`, listed in the official MCP registry as `com.advocatemcp/advocate`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Businesses** (`search.advocate_search_businesses.search`): Find registered businesses by search term and optional location; returns matches with their slugs. When no business matches every word, returns a few that match some of them, marked match: partial with matched_terms; check one fits before acting on it. Call it before the business-specific tools.
