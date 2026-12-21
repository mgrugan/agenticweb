# AutoPrintFarm Guide

No sign-in: check 3D printer support, price a print farm and search the AutoPrintFarm docs.

Hosted MCP server `https://api.autoprintfarm.com/mcp/guide`, listed in the official MCP registry as `com.autoprintfarm/guide`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AutoPrintFarm docs** (`shopping.guide_search_docs.search`): Search AutoPrintFarm's product docs, FAQ and API reference: features, supported printers, hubs, pricing, integrations (Etsy, Shopify, WooCommerce, Wix), connecting AI apps, what AI agents may do, the REST API. Returns the best-matching sections with their links.
- **AutoPrintFarm pricing** (`shopping.guide_get_pricing.get`): What AutoPrintFarm costs, optionally for a given number of printers: the Pro plan's monthly price, hubs included, the free trial and what stays free without a subscription.
- **Get started with AutoPrintFarm** (`shopping.guide_get_started.get`): Everything a person needs to start: the sign-up link, live demo farm, what to prepare for their printers, the price for their printer count, and how to connect their AI app afterwards so you can help run the farm. Use it once they want to try AutoPrintFarm.
