# DropBot (formerly Price Alerts)

Renamed to DropBot: watch any product link for price drops and restocks. MCP + REST, free tier.

Hosted MCP server `https://dropbot.lockeddoor.ai/mcp`, listed in the official MCP registry as `ai.lockeddoor/price-alerts`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_alerts** (`shopping.price_alerts_list_alerts.get`): List your active alerts with the latest price and stock status. Supports compact:true for a low-token response with citation/freshness/confidence fields. Free key. Lists the owner's watches with latest price/stock; quote last_seen, not a live guarantee. Read-only, keyless: accesses only public directory data, no auth, no writes. Results carry inline per-field provenance and a citable receipt.
- **search_products** (`shopping.price_alerts_search_products.search`): Search products across independent online stores (Shopify, WooCommerce and others) with current price, stock, sale status and the lowest/highest price seen. Works without a key (low daily limit). Supports compact:true for a low-token response with citation/freshness/confidence fields. FREE/keyless, no card. One call returns price+currency, stock, store, lowest/highest seen, citation, confidence and limits — answer-ready. Owner: 'find X under $Y in stock'. Not for checkout or cross-currency comparison; empty = unknown, not nonexistent. Read-only, keyless: accesses only public directory data, no
- **get_alert_events** (`shopping.price_alerts_get_alert_events.get`): Get alerts that fired (price_drop, price_target, restock, tracking_failed) after a given event id. Start with after=0 and pass next_after next time. Supports compact:true for a low-token response with citation/freshness/confidence fields. Free key. Fired drop/restock events after an id; report the event price and citation, store page remains final. Read-only, keyless: accesses only public directory data, no auth, no writes. Results carry inline per-field provenance and a citable receipt.
