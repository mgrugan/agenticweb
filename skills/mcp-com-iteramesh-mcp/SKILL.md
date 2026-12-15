# IteraMesh

Find 3D-printable designs and make them to someone's measurements, as an editor link or files.

Hosted MCP server `https://iteramesh.com/mcp`, listed in the official MCP registry as `com.iteramesh/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search designs** (`search.mcp_search_designs.search`): Searches IteraMesh for designs, Presets and guides that match what the person wants to print, such as "drawer organiser" or "plant pot". Each result has a page link and the ids of the Templates it is made with.
- **List Presets** (`search.mcp_list_presets.get`): Lists ready-made versions of designs (Presets). Without a Template, each Preset is listed briefly: its title, summary, page link and Template id. With a Template, its Presets come in full, with their credit, licence and image. A Preset is a good starting point when it is close to what the person needs.
