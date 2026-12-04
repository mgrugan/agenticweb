# Cesure

Write, edit, transpose and play guitar tabs and staff notation in Cesure.

Hosted MCP server `https://api.cesure.app/mcp`, listed in the official MCP registry as `app.cesure/cesure`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the catalog** (`tools.cesure_search_catalog.search`): Search Cesure's catalog of free pieces by words of a title, a composer or both: a piece is found when each word is in one of them, a short joining word such as 'by' aside; the best matches come first, 20 a call (offset skips that many; when there are more, the answer's more gives the next offset); returns title, artist, licence and link.
