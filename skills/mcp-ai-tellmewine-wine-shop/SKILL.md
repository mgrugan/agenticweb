# Tell Me Wine

Wines in stock at Singapore shops: picks by dish, occasion or budget from sommelier Nora, and carts.

Hosted MCP server `https://mcp.tellmewine.ai/mcp`, listed in the official MCP registry as `ai.tellmewine/wine-shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend wines** (`finance.wine_shop_recommend_wines.get`): Nora picks wines in stock at Singapore shops for an occasion, a dish or a budget, with the reason for each pick. Returns up to 5 wines (more for a party) with price (SGD) and a page link. Give whatever the user said: occasion or food, budget per bottle or a total for several bottles, wine type, taste. With bottles, also returns bottle_plan: which wines and how many, adding up within the total. When the user gave little, the reply includes ask_user: a question worth asking before the final pick.
- **Search wines** (`finance.wine_shop_search_wines.search`): Find wines sold in Singapore by name, type, country, region, grape or price range (SGD). Returns up to 10 wines, in-stock first; sort by price for the cheapest or the dearest.
- **Weekly tasting calendar / 本週品飲週曆** (`finance.wine_shop_get_weekly_tasting_calendar.get`): This week's biodynamic wine-tasting calendar for Singapore: which days are fruit, flower, leaf or root days, computed from the moon's position against the constellations, with a calendar image. Published every Sunday 18:00 SGT for the coming week. 生物動力法品飲週曆：本週哪天是果日、花日、葉日、根日，依月亮在星座中的位置計算，附週曆圖；每週日 18:00（新加坡時間）發布下一週。
