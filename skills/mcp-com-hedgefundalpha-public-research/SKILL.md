# Hedge Fund Alpha Research

Search public Hedge Fund Alpha metadata and find official membership and data product pages.

Hosted MCP server `https://hedgefundalpha.com/mcp`, listed in the official MCP registry as `com.hedgefundalpha/public-research`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search public HFA content** (`shopping.public_research_search_hfa_content.search`): Search a dated snapshot of recent public Hedge Fund Alpha article metadata. Returns titles and links, never article bodies or subscriber content.
- **List recent public HFA content** (`shopping.public_research_list_recent_hfa_content.get`): List recently published metadata from the dated snapshot for an allowlisted public editorial type.
- **Get official HFA offering pages** (`shopping.public_research_get_hfa_offerings.get`): Return official Hedge Fund Alpha membership, data, and licensing pages without making price or availability claims.
