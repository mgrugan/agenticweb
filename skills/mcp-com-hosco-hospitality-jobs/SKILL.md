# Hosco Hospitality Jobs

Search Hosco's live hospitality jobs across Spain, Italy, France, the UK and Switzerland.

Hosted MCP server `https://mcp.hosco.com/mcp/public`, listed in the official MCP registry as `com.hosco/hospitality-jobs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Jobs Tool** (`search.hospitality_jobs_search_jobs_tool.search`): Semantic + structured search over Hosco hospitality jobs. Mirrors the smart filtering and ranking from hosco-v2: hard-excludes private/expired/inactive postings, supports visibility/promotion/external filters, configurable language matching (subset/any/all), and the v2 "suggested" ordering (relevance → Hosco-native → VIP → freshness). Returns ranked matches with relevance scores.
- **List Jobs Tool** (`search.hospitality_jobs_list_jobs_tool.get`): List the most recently published Hosco jobs, paginated. Use this when no semantic search is needed — for natural-language search, use the search jobs tool instead.
- **Search Courses Tool** (`search.hospitality_jobs_search_courses_tool.search`): Search Hosco's catalogue of hospitality courses and training programmes (bartending, culinary, hospitality management, languages, revenue management and more). Supports a free-text query plus filters for category, language, learning type and price. Hidden and deleted courses are never returned. Every result carries a canonical `url`.
