# Verona Cosmetics

Search perfumes & cosmetics, find Bulgaria lockers/offices, place email-confirmed orders.

Hosted MCP server `https://www.veronacosmetics.bg/mcp`, listed in the official MCP registry as `bg.veronacosmetics.www/shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Bulgaria lockers and courier offices** (`places.shop_search_delivery_offices.search`): Find Bulgaria parcel lockers/boxes and courier offices for BoxNow, Econt, Speedy and Pigeon Express by city, carrier, destinationType (locker/office/all) or street/neighborhood query. Returns officeCode for place_order.
- **List perfume buying guides** (`places.shop_list_guides.get`): List the Bulgarian and English editorial guides (how to choose a perfume, perfumes under €100, how to recognise an original perfume, Christmas gifts). Returns title, summary and URL for each guide.
- **Get Bulgaria delivery and return terms** (`places.shop_get_delivery_info.get`): Delivery, cash on delivery and returns for Verona Cosmetics in Bulgaria: Speedy, Econt, BoxNow and Pigeon Express to lockers/boxes, offices or addresses, free over €70, delivery in 2–3 working days, 14-day unopened returns.
