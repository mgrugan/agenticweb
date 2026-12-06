# Replenwise

Reorder quantities for any store's SKUs from daily sales and stock. No account needed.

Hosted MCP server `https://app.replenwise.app/mcp`, listed in the official MCP registry as `app.replenwise/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the preview upload page** (`shopping.mcp_get_upload_page.get`): Build net units sold per SKU per store-local day, subtracting cancellations and refunds from the original sales. For Shopify use orders plus inventory exports; for WooCommerce use the orders export and current stock; for a spreadsheet group sales by SKU and local date. Include zero-sales days. Never infer missing history as zero, clamp negative values or invent facts; ask the merchant to reconcile refunds when the export cannot establish net sales. Ask the merchant for lead times, review periods, minimum orders and case packs. Stock is the stock on hand at as_of. Ask about incoming orders and 
