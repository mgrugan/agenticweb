# FYPA

Restock history and free alerts for sold-out items: when it's back, usual time, one-tap alert link.

Hosted MCP server `https://fypa.app/mcp/public`, listed in the official MCP registry as `app.fypa/restock-alerts`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **When is it back in stock?** (`tools.restock_alerts_restock_history.get`): Use when an item is sold out, out of stock or unavailable and the person asks when it will be back, whether it restocks, or how often. Search by product name or paste the product link. Returns when it was last back, how often it comes back, its usual restock time when there's a clear pattern, how many people wait for it on FYPA, and a one-tap link for a free alert next time. For a link FYPA isn't watching yet, returns the link to start watching it.
- **What's been restocked** (`tools.restock_alerts_recent_restocks.get`): Use when someone asks what has restocked or come back in stock lately, or is hunting hard-to-get items and wants to see what's back. Lists items FYPA's monitor caught back in stock in the last 60 days, newest first, with store, when, usual restock time and a one-tap alert link. Optionally filter by store.
