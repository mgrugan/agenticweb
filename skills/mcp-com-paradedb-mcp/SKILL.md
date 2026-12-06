# ParadeDB

Search and read ParadeDB documentation and website content.

Hosted MCP server `https://www.paradedb.com/mcp`, listed in the official MCP registry as `com.paradedb/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ParadeDB content** (`search.mcp_search_content.search`): Search ParadeDB docs and website pages with keywords or a question. Returns titles, URLs, and excerpts. Use get_page to read a page.
- **List ParadeDB content** (`search.mcp_list_content.get`): List docs and website pages with titles and URLs. Optionally filter by section.
- **Get ParadeDB product info** (`search.mcp_get_product_info.get`): Get a structured overview of ParadeDB: what it is, how to install it, and key links (docs, GitHub, blog). Useful for grounding before answering questions.
