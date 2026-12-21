# eSIMSure: travel eSIMs

Find and compare travel eSIM plans for 190+ countries, check a phone, get a checkout link.

Hosted MCP server `https://mcp.esimsure.com/mcp`, listed in the official MCP registry as `com.esimsure/travel-esim`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a country or region** (`travel.travel_esim_find_destinations.search`): Countries and regions we have eSIMs for, with the lowest price. Give a country name or its 2-letter code; for a city, give its country. Without a query: the most popular countries and every region.
- **What can be read** (`travel.travel_esim_list_pages.get`): Our public pages and travel guides: questions and answers, how it works, refunds, terms, connection help, the partner programme, inviting a friend, and articles about mobile internet by country. Then use read_page.
