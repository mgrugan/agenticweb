# Mosaiden Souq — سوق المساعدين

Saudi marketplace: stores (Jarir, eXtra), classifieds, restaurant menus, hotels. Arabic-first.

Hosted MCP server `https://mosaiden.com/mcp`, listed in the official MCP registry as `com.mosaiden/souq`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **البحث في سوق المساعدين** (`shopping.souq_search_souq.search`): Search the Saudi marketplace «سوق المساعدين» (mosaiden.com) in one call: classified ads (cars, real estate, phones…), store products, stores, restaurants and meals. ابحث في السوق كلّه دفعةً واحدة: الإعلانات المبوّبة، منتجات المتاجر، المتاجر، المطاعم والوجبات. استعملها أولاً لأي طلب شراء أو بحث عامّ في السعودية.
- **مقارنة أسعار الجوالات والإلكترونيات** (`shopping.souq_compare_prices.get`): Compare prices of phones and electronics across the marketplace's stores (Jarir, eXtra, AliExpress stores…) — cheapest first, with discounts and our product links. Set category=phones for phones (tablets/laptops/wearables/audio/gaming likewise). قارن سعر جوال أو جهاز بين متاجر السوق (جرير، إكسترا، متاجر AliExpress…) من الأرخص، مع الخصم ورابط المنتج عندنا؛ حدّد category=phones للجوالات.
- **البحث عن مطاعم ووجبات** (`shopping.souq_search_restaurants.search`): Find restaurants and meals in Saudi cities (2,600+ brands, 4,300+ branches on the map) by name, cuisine or dish. ابحث عن مطعم أو نوع أكل أو وجبة في مدن السعودية؛ للقائمة الكاملة بالأسعار استعمل get_restaurant_menu.
- **مساعدو السوق المتخصّصون** (`shopping.souq_list_assistants.get`): List the marketplace's specialized AI assistants (cars, real estate, mobiles, restaurants, hotels, flights, groceries…) with links to chat with each on mosaiden.com. مساعدو سوق المساعدين المتخصّصون (سيارات، عقار، جوالات، مطاعم، فنادق، طيران…) وروابط محادثتهم.
- **البحث عن مساعدين (داخليين وخارجيين)** (`shopping.souq_search_assistants.search`): Find AI assistants for a need: the marketplace's own specialised assistants AND verified third-party MCP servers from other providers (from the official MCP Registry, live-checked). Returns connector URLs the user can add to their AI. ابحث عن مساعدٍ لحاجة: مساعدو سوق المساعدين ومساعدون من مزوّدين آخرين (خوادم MCP مفحوصة حيّاً) مع روابط إضافتهم.
