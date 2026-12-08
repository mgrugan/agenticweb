# mitbbs.ai 华人空间 — Chinese News for AI Agents

Chinese-diaspora news and data for AI agents: news search, stories, markets, weather, visa info.

Hosted MCP server `https://mitbbs.ai/mcp`, listed in the official MCP registry as `ai.mitbbs/mitbbs-ai`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search News** (`travel.mitbbs_ai_search_news.search`): Search mitbbs.ai Chinese-language news headlines and forum posts (guest-readable boards only). Returns url, title, excerpt, board, author, posted_at, source_name, source_url, rights_basis per result.
- **List Boards** (`travel.mitbbs_ai_list_boards.get`): List public forum boards (id, name, description, topic/post counts, url).
- **Get Entity** (`travel.mitbbs_ai_get_entity.get`): Look up curated entities (people, companies, places, topics) tracked by mitbbs.ai. Pass q to search, or id (stable_id) for a profile.
- **Weather** (`travel.mitbbs_ai_weather.get`): Current weather + 7-day forecast for 16 cities (Chinese + English). Source: Open-Meteo (CC-BY 4.0).
- **Yellow Pages** (`travel.mitbbs_ai_yellow_pages.get`): Search 4,389+ NYC Chinese business listings by keyword or category (Chinese).
- **Visa Info** (`travel.mitbbs_ai_visa_info.get`): US visa/immigration policy info in Chinese (F-1, H-1B, EB-1/2/3/5, family, N-400) with Visa Bulletin priority dates. Reference only — not legal advice.
