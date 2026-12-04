# Pocket Pothi

Verified Hindu prayer texts: stotras, aartis, chalisas, shlokas, Gita, in Devanagari and Roman.

Hosted MCP server `https://pocketpothi.com/mcp`, listed in the official MCP registry as `com.pocketpothi/pocket-pothi`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search prayers** (`tools.pocket_pothi_search.search`): Search Pocket Pothi's verified Hindu prayer texts by name, alias, first line or a phrase (Devanagari or English letters), deity or type. Returns ids, titles and page URLs; use fetch or get_text for the full text.
- **List prayers** (`tools.pocket_pothi_list_texts.get`): List the catalog, optionally filtered by deity or type. Returns ids, titles, type, language, verse count and links (no full text).
