# China Footnotes

China travel facts and local tips, sourced and dated: hours, tickets, booking and pre-trip setup.

Hosted MCP server `https://chinafootnotes.com/mcp`, listed in the official MCP registry as `com.chinafootnotes/china-footnotes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search places** (`travel.china_footnotes_search_places.search`): Search China Footnotes for sights and neighbourhoods in the Chinese cities it covers. Matches English or Chinese names, aliases, district, type and tags. Suited to questions about what to see or do in a city, and to finding a place's id from its name. With no arguments it lists places and the city ids covered; asked about a city it does not cover, it says so rather than returning unrelated places. Returns short summaries with ids and page links, best match first; matchedAll is false when no place matched the whole query and the results only share some words with it. Opening hours, tickets, boo
- **List pre-trip topics** (`travel.china_footnotes_list_pretrip_topics.get`): List the China Footnotes "Before you go" topics for foreign visitors preparing a trip to China: when to go, visa and entry, arrival card, paying, internet and SIM, apps, booking ahead, getting around, safety. Returns each topic's id, title, one key fact, check date and page link; the full topic comes from get_pretrip_topic.
- **Get current notices** (`travel.china_footnotes_get_current_notices.get`): List dated notices in effect on a date (today in Asia/Shanghai unless date is given) for places in China Footnotes, such as holiday traffic controls, temporary closures and special opening hours, each with its sources. Filter by city or place. Only notices the editors have entered are included; this is not a live news feed, and an empty list does not mean nothing has changed.
