# Флорипа по-русски

Russian-language guide to Florianópolis: verified records, events, meetups.

Hosted MCP server `https://floripa.info/mcp`, listed in the official MCP registry as `ai.inite/floripa`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the guide** (`tools.floripa_search_guide.search`): Search the verified Russian-language guide to life in Florianópolis and Santa Catarina (visas, documents, housing, healthcare, birth, money, surfing, nightlife). Returns titles, URLs, short answers and last-verified dates.
- **Events in Florianópolis** (`tools.floripa_list_events.get`): City events with Russian titles and a link to each event's page. Filter by day, theme, district, price and time of day; a long-running exhibition is one row with `until`. time_of_day skips events with no stated time and counts them in time_unknown.
- **Community meetups** (`tools.floripa_list_meetups.get`): Upcoming meetups of the Russian-speaking community in Florianópolis, with a Telegram link to sign up.
- **Moving step by step** (`tools.floripa_moving_steps.get`): The route for moving to Florianópolis, step by step with deadlines, each step linked to its guide record. With basis, kids and people also returns plan_url: the person's own dated plan, kept in the link and not on our side.
- **What changed** (`tools.floripa_whats_changed.get`): Recent substantive changes in the open guide records: date, record and the gist of the change.
- **Florianópolis news** (`tools.floripa_list_news.get`): Latest Florianópolis and Santa Catarina news retold in Russian: alerts, transport, city life. Each item links to its page and the original outlet.
