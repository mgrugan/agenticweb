# Darbujan.com

Catalogue of Czech websites, apps and games by one developer and their MCP servers.

Hosted MCP server `https://darbujan.com/api/mcp`, listed in the official MCP registry as `com.darbujan/catalog`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`developer.catalog_get_project_info.get`): Returns what Darbujan.com is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`developer.catalog_get_important_links.get`): Returns the main public pages of Darbujan.com with absolute URLs and short descriptions.
- **Přehled projektů** (`developer.catalog_list_projects.get`): Lists websites, apps and games by Hynek Dařbujan with their purpose, status and URLs. Search in Czech or leave the query empty for all.
- **Katalog MCP serverů** (`developer.catalog_list_mcp_servers.get`): Lists public MCP servers of the projects with endpoint, documentation, tools and what each is good for, plus the result of the last availability check. Connect the endpoint of the one you need.
