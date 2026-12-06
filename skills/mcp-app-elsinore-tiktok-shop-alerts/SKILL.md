# Elsinore: US TikTok Shop Competitor Price & New-Product Alerts

Live US TikTok Shop competitor price drops, promo swaps, and new SKU alerts with TikTok links.

Hosted MCP server `https://api.elsinore.app/mcp`, listed in the official MCP registry as `app.elsinore/tiktok-shop-alerts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tracked TikTok Shop stores** (`shopping.tiktok_shop_alerts_list_tracked_stores.get`): List US TikTok Shop storefronts tracked publicly by Elsinore, including seller_id, slug, active SKU count, and public page URL.
- **Get recent changes across all stores** (`shopping.tiktok_shop_alerts_get_recent_events.get`): Get the latest public US TikTok Shop catalog changes (price drops, promo swaps, new SKU drops) across all tracked storefronts.
