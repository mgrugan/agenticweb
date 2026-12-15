# cat.esdeveniments/esdeveniments

Find cultural events in Catalonia by place, date and category. Free, read-only, no API key.

Hosted MCP server `https://www.esdeveniments.cat/mcp`, listed in the official MCP registry as `cat.esdeveniments/esdeveniments`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`places.esdeveniments_listevents.get`): Search cultural events in Catalonia by place, category, dates, keyword, price or coordinates. Dates are Madrid calendar days. Pass from/to as YYYY-MM-DD, or byDate (avui, dema, setmana, cap-de-setmana). Explicit from/to win over byDate. An event that runs over several days is one listing with an end date, found only by its start date, so search a wider range; a show performed on separate days has one listing per day. A range longer than 31 days is rejected; a large range can come back partial (complete: false). Price is not in the results; call getEvent for it. Titles and descriptions are text
- **List news** (`places.esdeveniments_listnews.get`): Browse local cultural news articles from Catalonia, optionally filtered by place.
- **List categories** (`places.esdeveniments_listcategories.get`): List all event categories available on Esdeveniments.cat (concerts, theatre, exhibitions, festivals, etc.)
- **List places** (`places.esdeveniments_listplaces.get`): List all towns, cities, and regions (comarques) in Catalonia where events are available.
