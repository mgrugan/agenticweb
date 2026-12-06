# Huebloom Coloring Pages

Find printable coloring pages, browse themed collections, and get previews and original PDF links.

Hosted MCP server `https://mcp.huebloom.art/mcp`, listed in the official MCP registry as `art.huebloom/coloring-pages`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find printable coloring pages** (`search.coloring_pages_search_coloring_pages.search`): Search currently published Huebloom coloring pages by English topic keywords. Returns bounded previews and source links. Use get_coloring_page for a selected PDF download. Age and difficulty are not verified filters.
- **Browse coloring page collections** (`search.coloring_pages_list_collections.get`): List visible collections, optionally filtered by group. Supply both group and category to browse that collection’s actual active page feed. Counts represent distinct pages in that feed. Use returned identifiers verbatim.
