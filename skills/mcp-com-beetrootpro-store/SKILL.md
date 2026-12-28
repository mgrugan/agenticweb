# Beetroot Pro

List Beetroot Pro products with live price and stock, and start an order on a Stripe payment page.

Hosted MCP server `https://beetrootpro.com/api/mcp`, listed in the official MCP registry as `com.beetrootpro/store`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`shopping.store_list_products.get`): List Beetroot Pro products with sku, name, slug, live price in USD, availability, customer rating and page URL. Use the sku with create_checkout.
- **Find a protocol** (`shopping.store_find_protocol.search`): Look up which Beetroot Pro product matches a goal, with its sku and label directions. goal="acute" is for one race or hard session, goal="chronic" is for daily use through a training block.
