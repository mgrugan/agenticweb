# Driftsheet

Garden plants for the UK and north-eastern US: sizes, companion plants and designers’ gardens.

Hosted MCP server `https://www.driftsheet.com/mcp`, listed in the official MCP registry as `com.driftsheet/driftsheet`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Driftsheet plants** (`tools.driftsheet_search_plants.search`): Searches the plant catalogue by name, plain-language question, appearance (visualQuery) and growing conditions. Covers the core selection by default, and scope widens it; nextScope names the next wider selection. A purpose limits results to core. Results are paged with offset and nextOffset.
- **Find designer garden references** (`tools.driftsheet_find_designer_references.search`): Finds credited garden photographs by designer, or by plants shown together. requestedMatches separates exact names from weaker links, and exactOnly returns exact names alone. Plant detections are estimates. Bounding boxes use [top, left, bottom, right] on a 0–1000 grid.
