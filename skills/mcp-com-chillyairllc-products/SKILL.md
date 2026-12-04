# Chilly Air Products

Read-only Chilly Air LLC HVAC product catalog for AI agents. No orders or customer data.

Hosted MCP server `https://chillyairllc.com/mcp`, listed in the official MCP registry as `com.chillyairllc/products`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`shopping.products_list_products.get`): List published Chilly Air products (WooCommerce) with SKU, categories, availability, listed price where the site shows one, shipping summary and how each item is ordered (online checkout or freight quote). Refrigerants are separate: use list_refrigerants.
- **Search products** (`shopping.products_search_products.search`): Keyword search over product name, SKU, short description and category (all words must match). Also returns matching refrigerants (quote only).
- **List categories** (`shopping.products_list_categories.get`): Product categories with slugs, parent category, product counts and URLs (includes the quote-only Refrigerants line).
- **List refrigerants** (`shopping.products_list_refrigerants.get`): Refrigerants Chilly Air supplies, with type, available sizes, spec page URL and ordering terms. Quote only: contact for pricing.
- **Get shipping, returns and how-to-order policy** (`shopping.products_get_shipping_policy.get`): Shipping regions, rates, lead times and freight rules, the refund and returns policy (text as published), and how orders and quotes work.
- **Get contact / quote link** (`shopping.products_get_quote_link.get`): Phone, text, email and contact-page links for a quote. Pass a product id, SKU or slug to get a pre-filled email subject (and the add-to-cart link if the item is sold online). Does not send anything.
