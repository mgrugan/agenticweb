# Boken Japan: rural and small-town Japan travel data

Read-only travel data for every municipality in Japan, from bokenjapan.com

Hosted MCP server `https://bokenjapan.com/mcp/`, listed in the official MCP registry as `com.bokenjapan/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search places** (`travel.mcp_search_places.search`): Full-text search over BokenJapan towns and facilities (name, Japanese name, description, town, prefecture, category, town address, source URL, page URL, photo URL). Returns published rows only, with canonical bokenjapan.com URLs. Queries need at least 3 characters.
- **List prefectures** (`travel.mcp_list_prefectures.get`): List every prefecture loaded into the guide, with its canonical URL and published counts.
