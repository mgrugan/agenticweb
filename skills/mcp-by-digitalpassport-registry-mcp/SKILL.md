# Digital Passport Belarus

Read-only MCP server for Belarusian company verification by UNP, legal status, and knowledge graph.

Hosted MCP server `https://digitalpassport.by/api/mcp`, listed in the official MCP registry as `by.digitalpassport/registry-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Поиск белорусских компаний в реестре** (`tools.registry_mcp_search_belarus_companies.search`): Поиск белорусских организаций по названию, бренду, УНП, городу или специализации из графа знаний. Работает строго в режиме чтения.
- **Просмотр графа специализаций и отраслей** (`tools.registry_mcp_explore_knowledge_graph.get`): Просмотр двухуровневого графа знаний белорусского бизнеса: широких направлений и канонических специализаций с количеством подтверждённых компаний. Работает строго в режиме чтения.
