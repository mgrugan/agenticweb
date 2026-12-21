# Kash.click for shoppers in France

Browse public shops in France. Pilot OAuth adds personal orders and carts. Pay on the shop site.

Hosted MCP server `https://mcp.kash.click/mcp/buyer`, listed in the official MCP registry as `click.kash/kash-buyer`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kash buyer capabilities** (`shopping.kash_buyer_buyer_get_capabilities.get`): List enabled shopping features. Read kash://guide/start for the shopping guide. No tool places orders, reserves stock or takes payment.
- **Rechercher des commerces** (`shopping.kash_buyer_search_shops.search`): Search the public French Kash directory by name, activity, town or proximity. Use only coordinates provided or authorised by the user. Municipality distances refer to the town centre. Online ordering hours are not physical opening hours. Results may be partial.
