# Taiwan Gifts

Food gifts and souvenirs from Taiwan by place, price, shelf life, and airport or station counter.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-gifts`, listed in the official MCP registry as `com.cubelv/taiwan-gifts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find gifts and souvenirs** (`travel.taiwan_gifts_find_gifts.search`): Finds gifts and souvenirs from Taiwan by kind, brand, area, keyword, price, shelf life, storage, delivery, airport or station counter and who they suit, most recommended first or by price or shelf life, with the guides that rank them. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-gifts/): each call names a method and passes its arguments in args.
- **Find gift guides** (`travel.taiwan_gifts_find_gift_guides.search`): Finds CubeLV's ranked guides to gifts from Taiwan, one topic each, such as pineapple cakes, one city's specialties, an airport or Lunar New Year gift boxes, with links and update dates. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-gifts/): each call names a method and passes its arguments in args.
- **List gift brands** (`travel.taiwan_gifts_list_gift_brands.get`): Lists the brands covered, with how many gifts each has, the city or county it comes from, its website and where to buy. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-gifts/): each call names a method and passes its arguments in args.
