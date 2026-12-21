# Yanba Tea

Yanba Tea: 44 Chinese teas, US delivered pricing ($16.90 shipping, duties paid), x402 USDC checkout

Hosted MCP server `https://shop.aimore.biz/api/mcp`, listed in the official MCP registry as `biz.aimore.shop/yanba-tea`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List teas** (`tools.yanba_tea_list_teas.get`): List published Yanba teas from the store catalog. Optional filters: category name, roast (light, medium, or full), maximum USD price, and a free-text search over title, handle, SKU, tasting notes, and description. Prices are in US dollars. Use get_tea_details for one tea and recommend_tea for a short recommendation.
- **Recommend tea** (`tools.yanba_tea_recommend_tea.get`): Recommend up to three available Yanba teas from flavor, tasting notes, a USD budget, and occasion. Returns catalog details plus a short reason. Prices are in US dollars. Use list_teas to browse the full catalog.
