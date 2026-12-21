# Флорипа по-русски

Russian-language guide to Florianópolis: verified records, events, meetups.

Hosted MCP server `https://floripa.info/mcp`, listed in the official MCP registry as `ai.inite/floripa`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the guide** (`tools.floripa_search_guide.search`): Verified Florianópolis guides. Set lang to match the query.
- **Events in Florianópolis** (`tools.floripa_list_events.get`): Russian listings. Multi-day events include until. time_of_day skips untimed events (time_unknown). page_omits names filters absent from the link.
- **Community meetups** (`tools.floripa_list_meetups.get`): Local Russian-speaking meetups with Telegram signup links.
- **Moving step by step** (`tools.floripa_moving_steps.get`): Moving to Florianópolis. Supply basis, kids and people for a plan_url with deadlines. Personal answers stay in the link.
- **What changed** (`tools.floripa_whats_changed.get`): Recent guide changes with dates and summaries.
- **Florianópolis news** (`tools.floripa_list_news.get`): Florianópolis and SC news in Russian with links to original reporting.
