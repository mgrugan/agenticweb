# attenzione please notes

Search and read quote-based notes on how product teams use AI, plus a small data page.

Hosted MCP server `https://attenzioneplease.com/mcp`, listed in the official MCP registry as `com.attenzioneplease/notes`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search notes** (`shopping.notes_search_notes.search`): keyword search over every published note and data page (title, description, tags, faq and body). returns the best matches with a short snippet, newest first on ties. read a result with get_note (type note) or get_data_page (type data).
- **list notes** (`shopping.notes_list_notes.get`): published notes, newest first, with title, description, dates, tags and urls. filter by tag to browse one topic. the result also lists every tag with its note count.
- **get a data page** (`shopping.notes_get_data_page.get`): a living count page as markdown, with its metadata: how often product teams mentioned agents, harnesses, claude, mcp and other terms, per monthly window, with a log table and trends. without a slug it returns the most recently updated data page.
