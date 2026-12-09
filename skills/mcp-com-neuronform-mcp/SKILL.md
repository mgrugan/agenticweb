# NeuronForm 3D map models

Design 3D-printable multi-colour map models from OpenStreetMap data, render them, and share them.

Hosted MCP server `https://neuronform.com/mcp`, listed in the official MCP registry as `com.neuronform/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search places** (`places.mcp_search_places.search`): Searches places, streets, and house numbers in the place index of NeuronForm and returns candidates with name, lat, lon, and kind.
- **Get design guide** (`places.mcp_get_design_guide.get`): Returns the guide of one topic of the design JSON with the JSON schema of its fields.
- **List templates** (`places.mcp_list_templates.get`): Lists published gallery templates with slug, title, and image URL; with a slug it returns the design of that template.
