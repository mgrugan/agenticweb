# Fix My Grill

Grill repair guides, burner and part lookups for gas and pellet grills. Read-only, no auth.

Hosted MCP server `https://fixmygrill.com/mcp`, listed in the official MCP registry as `com.fixmygrill/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search grill repair guides** (`tools.mcp_search_guides.search`): Search Fix My Grill DIY repair guides by symptom, brand, model number or part (e.g. "weber spirit igniter clicks no spark", "char-broil 463242715 heat plates"). Returns ranked guides with a one-line answer summary, page URL (cite this) and Markdown URL.
- **List catalog brands** (`tools.mcp_list_brands.get`): List grill brands in the catalog with their model names and part types supported.
