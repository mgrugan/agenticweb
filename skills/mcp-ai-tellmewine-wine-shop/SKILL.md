# Tell Me Wine

Wines in stock at Singapore shops: picks by dish, occasion or budget from sommelier Nora, and carts.

Hosted MCP server `https://mcp.tellmewine.ai/mcp`, listed in the official MCP registry as `ai.tellmewine/wine-shop`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend wines** (`finance.wine_shop_recommend_wines.get`): Nora picks wines in stock at Singapore shops for an occasion, a dish or a budget, with the reason for each pick. Returns up to 5 wines with price (SGD) and a page link.
- **Search wines** (`finance.wine_shop_search_wines.search`): Find wines sold in Singapore by name, type, country, region, grape or price range (SGD). Returns up to 10 wines, in-stock first.
