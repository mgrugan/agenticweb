# watchfaces.co MCP Server

Read-only search of watchfaces.co Apple Watch faces, guides and install resources.

Hosted MCP server `https://watchfaces.co/mcp`, listed in the official MCP registry as `co.watchfaces/watchfaces`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Watch Faces** (`search.watchfaces_search_watchfaces.search`): Search the public watchfaces.co Apple Watch face catalog. Use this for requests by style, theme, color, keyword, Apple Watch model, or face type. Each result gives the face's title, canonical URL, image, categories, whether it is free or PRO, face type, compatible models and a link to get it.
- **Search Watch Faces Guides** (`search.watchfaces_search_guides.search`): Search watchfaces.co help pages and the titles of its guides, blog posts and watch faces, when a user asks how to install, change or share Apple Watch faces, or about complications or watchOS. It matches title words, so use short English keywords.
- **Get Watch Faces Resources** (`search.watchfaces_get_watchfaces_resources.get`): Return watchfaces.co URLs for agent discovery, the public watchface archive, guides, app page, App Store listing, and install guidance. Use this before giving download or install directions.
- **List Watch Face Collections** (`search.watchfaces_list_collections.get`): List the watchfaces.co collections (themed sets such as Flowers or Winter) with their face counts, pages and categories, and the categories that group them. Give a category to list only its collections.
