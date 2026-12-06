# Edge Lab

Query published LifeLongEdge Edge Lab trading-system research studies as structured data.

Hosted MCP server `https://lifelongedge.com/mcp`, listed in the official MCP registry as `com.lifelongedge/edge-lab`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Edge Lab studies** (`data.edge_lab_list_studies.get`): List every published (public) Edge Lab research study: slug, title, published date, and URL. Returns the authoritative catalog so the answer comes from the real index rather than a guess. Takes no arguments.
