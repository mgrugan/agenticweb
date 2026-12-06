# co.theoldways/library

Search historical texts and mythology references with citation URLs from The Old Ways library.

Hosted MCP server `https://mcp.theoldways.co/mcp`, listed in the official MCP registry as `co.theoldways/library`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search The Old Ways public library** (`search.library_search_library.search`): Search the Old Ways historical-text and mythology reference collection: Norse, Greek/Hellenic, Egyptian/Kemetic, Celtic and Zoroastrian writings, glossary, deity profiles and explanatory questions. Returns canonical citation URLs and short previews from a prebuilt lexical index. Not web search or verification of historical claims. Use read_page to examine the passage and recorded edition details. Known malformed and noindex pages are excluded.
- **List Old Ways books and supported collections** (`search.library_list_collections.get`): List available book landing pages, traditions, content types, index-build timestamp and the source policy before exploring The Old Ways. Index-build time is not the publication date of a historical text.
