# Atalı Kuyumculuk

Read-only gold jewelry catalog, live gold prices and store info of a jeweller in Samsun, Türkiye.

Hosted MCP server `https://atalikuyumculuk.com/mcp`, listed in the official MCP registry as `com.atalikuyumculuk/katalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ürün ara** (`shopping.katalog_search_products.search`): Searches the Atalı Kuyumculuk catalog (14K gold jewelry, certified Favori Pırlanta diamond rings, and Nacar watches, Samsun, Turkey). Accepts free-text queries in Turkish such as '14 ayar altın kolye', 'pırlanta tektaş yüzük', 'baget pırlanta yüzük' or 'erkek saat', plus optional filters for category, karat, price range in Turkish lira and stock. Returns a paginated list with current price (TRY, VAT included), karat, weight, stock status, image and product page URL.
- **Kategorileri listele** (`shopping.katalog_list_categories.get`): Lists Atalı Kuyumculuk product categories (e.g. bracelets, necklaces, earrings, rings, watches) as a tree with ids, names, product counts and category page URLs. Use the ids as category_id in search_products.
- **Altın fiyatları** (`shopping.katalog_get_gold_prices.get`): Returns Atalı Kuyumculuk's current buy and sell prices in TRY for gold (has/24k gram, 22k gram, çeyrek, yarım, ziynet, Ata lira) and, optionally, major currencies, with the last update time.
- **Mağaza bilgisi** (`shopping.katalog_get_store_info.get`): Returns Atalı Kuyumculuk store details: address in Samsun, phone, WhatsApp, weekly opening hours and whether it is open now, appointment purposes, shipping and return policy, and links to the website, privacy policy and FAQ.
