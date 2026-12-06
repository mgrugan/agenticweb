# Ghana in Numbers

Ghana's 2021 census by region, district, age, sex and schooling, and mobile money use by place.

Hosted MCP server `https://kwekuanansi.ai/mcp/ghana-numbers`, listed in the official MCP registry as `ai.kwekuanansi/ghana-numbers`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Count people in Ghana** (`places.ghana_numbers_ghana_count_people.get`): Use this when someone wants to know how many people live in Ghana, one of its regions or one of its districts, optionally narrowed by age band, sex or schooling: for example to size a market, an audience or a programme. Counts come from Ghana's 2021 Population and Housing Census. Do not use it for other countries, for years other than 2021, for income or spending, or for forecasts.
- **Mobile money reach in Ghana** (`places.ghana_numbers_ghana_mobile_money_reach.get`): Use this when someone asks what share of people in Ghana, one of its regions or one of its districts use mobile money, or wants to compare mobile-money use between two regions. The figure is the share of people aged 6 and over who used a mobile phone for financial transactions in the 2021 census. Do not use it for a breakdown by age or sex (the census table has none), for transaction values, for a named provider's customer numbers, for years other than 2021, or for other countries.
- **List Ghana regions and districts** (`places.ghana_numbers_ghana_list_places.get`): Use this when you need the exact name of a Ghana region or district before counting people there, or when someone asks which districts are in a region. Do not use it for towns, villages or addresses: the list holds regions and districts only.
