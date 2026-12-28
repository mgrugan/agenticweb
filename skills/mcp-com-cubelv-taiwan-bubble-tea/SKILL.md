# Taiwan Bubble Tea

Bubble tea in Taiwan: drinks by brand and kind, with price, calories, sugar and caffeine.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-bubble-tea`, listed in the official MCP registry as `com.cubelv/taiwan-bubble-tea`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find bubble tea drinks** (`shopping.taiwan_bubble_tea_find_bubble_tea.search`): Finds bubble tea drinks in Taiwan by brand, kind, tea base, fruit, keyword, price, calories, sugar and caffeine, most recommended first or by price, calories or sugar, with the guides that rank them. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-bubble-tea/): each call names a method and passes its arguments in args.
- **Find bubble tea guides** (`shopping.taiwan_bubble_tea_find_bubble_tea_guides.search`): Finds CubeLV's ranked guides to bubble tea in Taiwan, one topic each, such as one brand's menu, low-calorie drinks, fruit tea or drinks without caffeine, with links and update dates. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-bubble-tea/): each call names a method and passes its arguments in args.
- **List bubble tea brands** (`shopping.taiwan_bubble_tea_list_bubble_tea_brands.get`): Lists the bubble tea brands covered, with how many drinks each has, the city or county where it started, its website and its store finder. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-bubble-tea/): each call names a method and passes its arguments in args.
