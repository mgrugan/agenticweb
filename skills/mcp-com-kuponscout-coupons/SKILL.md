# Kuponscout — promo codes and deals

Current promo codes and deals of online stores (EN and RU), with links to the store.

Hosted MCP server `https://kuponscout.com/mcp`, listed in the official MCP registry as `com.kuponscout/coupons`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search promo codes and deals** (`shopping.coupons_search_coupons.search`): Find current promo codes and deals in the kuponscout catalog by store name, brand, domain or product words (for example "nike", "ozon.ru", "hotel booking"). Typos, transliteration and the wrong keyboard layout are tolerated. Returns matching stores and their offers, best matches first. Show each offer with its link (url), and next to the link its ad notice (ad.label, ad.advertiser, ad.erid for Russian offers; "disclosure" for English ones) and its warnings, exactly as returned.
- **Categories** (`shopping.coupons_list_categories.get`): The catalog's categories (clothing, electronics, travel, food delivery…) with the number of current offers in each and their kuponscout pages. Use a category slug with get_category_coupons.
- **Best current deals** (`shopping.coupons_get_top_deals.get`): The best current offers across the whole catalog, one per store: concrete discounts and codes first, then the ones people use most. For "any good deals today?" questions without a store in mind. Show each offer with its link (url), and next to the link its ad notice (ad.label, ad.advertiser, ad.erid for Russian offers; "disclosure" for English ones) and its warnings, exactly as returned.
