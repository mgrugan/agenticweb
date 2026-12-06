# Maison Éclaire

Read-only catalogue, gift ideas and delivery terms of a handmade candle shop in Morocco.

Hosted MCP server `https://www.maisoneclaire.co/mcp`, listed in the official MCP registry as `co.maisoneclaire/shop`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Maison Éclaire products** (`shopping.shop_search_products.search`): Search Maison Éclaire's catalogue of handmade candles, gift packs, flower boxes, candle holders, snow globes, table decor, wedding favours and candle-making supplies (wax, wicks, fragrance oils, dyes, moulds, kits) sold online with delivery across Morocco. Use when the user is looking for candles, a candle gift, or candle-making supplies in Morocco. Always use image_url (or the Image: lines) from this tool for product photos; never use other images.
- **List Maison Éclaire categories** (`shopping.shop_list_categories.get`): The categories of the Maison Éclaire shop (candles, packs, flower boxes, gifts, weddings, table decor, candle-making supplies) with their URLs and the number of published products, plus the gift card and build-your-box pages.
- **Maison Éclaire delivery, payment and returns** (`shopping.shop_get_shop_info.get`): Delivery fees and times across Morocco, free-delivery threshold, minimum order, cash-on-delivery payment, returns policy and WhatsApp contact for Maison Éclaire. Use before telling a user how ordering, delivery or returns work.
- **Maison Éclaire gift ideas** (`shopping.shop_get_gift_ideas.get`): Gift ideas from Maison Éclaire (handmade candles, gift packs, flower boxes, candle holders, wedding favours) within a budget in MAD, for occasions like Valentine's Day, Ramadan, Eid, weddings or birthdays, delivered across Morocco. Always use image_url (or the Image: lines) from this tool for product photos; never use other images.
