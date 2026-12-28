# CouponsRouter

Coupon codes for online stores with proof: cart-tested, used recently, or from the store.

Hosted MCP server `https://couponsrouter.com/mcp/listed/v1`, listed in the official MCP registry as `com.couponsrouter/coupons`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find coupon codes** (`shopping.coupons_find_coupons.search`): Look up current coupon codes for an online store. Each code comes with its proof: what it took off a real cart when we tested it, when a shopper last used it, or that the store published it. Use when the user is about to pay at a store, or asks for a code or a discount. Without a store it returns today's best tested codes. Not for product advice or price comparison.
