# ViMap projection mapping

Build ViMap projection mapping projects: surfaces, effects, templates and shows, opened as a link.

Hosted MCP server `https://vimap.app/mcp`, listed in the official MCP registry as `app.vimap/vimap`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List layout templates** (`tools.vimap_list_templates.get`): Ready-made surface layouts (a facade, a stage, three boxes, a gallery wall…). Using one in build_project saves you from writing corner coordinates. Returns each template's id, name and its surfaces in order.
- **List content** (`tools.vimap_list_content.get`): Animated content that can play on a surface. "shader" items are looping patterns and effects with two colours. "canvas" items are panels, stories and games; wholeWall ones move across all surfaces as one picture. Filter with kind and search.
