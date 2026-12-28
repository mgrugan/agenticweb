# GameAssets.co 3D asset catalog

Search 120 game-ready 3D assets: realistic street props with free CC0 GLBs and rigged characters.

Hosted MCP server `https://gameassets.co/mcp`, listed in the official MCP registry as `co.gameassets/catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_assets** (`shopping.catalog_search_assets.search`): Find assets by words, collection, kind or triangle budget. Returns summaries with sizes, triangle counts, free file URLs and prices. Free prop files are CC0 web versions (LOD1 and LOD2 GLB); the paid Pro files add LOD0, 2048 px textures, FBX, OBJ and Blender.
- **list_groups** (`shopping.catalog_list_groups.get`): The collections and categories and how many assets each has.
- **get_pack** (`shopping.catalog_get_pack.get`): What each pack contains, its price and its buy link.
