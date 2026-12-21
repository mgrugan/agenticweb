# DigitalPassport Belarus

Verified Belarus company passports by UNP, business search, and direct B2B quote requests.

Hosted MCP server `https://digitalpassport.by/api/mcp`, listed in the official MCP registry as `by.digitalpassport/registry`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Поиск белорусских компаний в реестре** (`search.registry_search_belarus_companies.search`): Поиск белорусских организаций по названию, бренду, УНП, городу или специализации из графа знаний. Работает строго в режиме чтения.
- **Просмотр графа специализаций и отраслей** (`search.registry_explore_knowledge_graph.get`): Просмотр двухуровневого графа знаний белорусского бизнеса: широких направлений и канонических специализаций с количеством подтверждённых компаний. Работает строго в режиме чтения.
