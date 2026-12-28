# Ultra.by – online store in Belarus

Ultra.by is an online store in Belarus with phones, laptops, TVs, monitors and home appliances.

Hosted MCP server `https://mcp.ultra.by/mcp`, listed in the official MCP registry as `by.ultra/shop`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Поиск товаров** (`shopping.shop_search_products.search`): Search in-stock products of the ultra.by online store (Belarus) by a free-text query in Russian or English; handles typos and wrong keyboard layout. Best results: translate the request into Russian for query (keep brands and models as is) and answer in the shopper's language. Optional filters: price range in BYN, category, brand, page. Returns up to 60 items per page (product_id, name, price in BYN, availability, product URL, image) and next_page. / Поиск товаров в наличии ultra.by (Беларусь) по запросу на русском или английском, с учётом опечаток и раскладки. Фильтры: цена в BYN, раздел, брен
- **Как выбрать** (`shopping.shop_get_buying_guide.get`): ultra.by "How to choose" guide for a product category: key criteria and recommended values, frequent questions, a category link and in-stock examples. When there is no guide, returns found=false with similar guides. / Гид ultra.by «Как выбрать» по разделу: главные критерии и значения, частые вопросы, ссылка на раздел, примеры товаров в наличии. Если гида нет — found=false и похожие гиды.
- **Пункты самовывоза** (`shopping.shop_get_shops.get`): ultra.by pickup point in Minsk: address, opening hours and phone numbers. / Пункт самовывоза ultra.by в Минске: адрес, часы работы, телефоны.
