# NovΔ mAInd

Read-only space news, launch tracker and company profiles from NovΔ mAInd (nova-maind.com).

Hosted MCP server `https://nova-maind.com/mcp`, listed in the official MCP registry as `com.nova-maind/nova-maind`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`media.nova_maind_search_articles.search`): Full-text search over published NovΔ mAInd articles (titles, tags and body). Returns id, title, date, URL and a snippet. Use get_article to read one.
- **List launches** (`media.nova_maind_list_launches.get`): Orbital launches from the NovΔ mAInd launch tracker (UTC). Filter by status (upcoming | completed), and by date range (YYYY-MM-DD).
- **List companies** (`media.nova_maind_list_companies.get`): Space and aerospace company profiles published by NovΔ mAInd (name, tagline, type, country).
