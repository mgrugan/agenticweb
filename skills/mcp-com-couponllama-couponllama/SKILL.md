# CouponLlama: Shopper-Rated Promo Codes

Live promo codes for online stores, with shopper votes on whether each worked. Free, no API key.

Hosted MCP server `https://couponllama.com/mcp`, listed in the official MCP registry as `com.couponllama/couponllama`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search stores** (`developer.couponllama_search_stores.search`): Stores CouponLlama covers that match a name or a category, with how many live codes each has and its best offer. Use it to browse (“which pet stores have codes?”) or when the user isn't sure of a store's exact name.
- **List categories** (`developer.couponllama_list_categories.get`): Every store category, with its slug, what it covers and how many stores in it have a live code.
- **Latest promo codes** (`developer.couponllama_latest_promo_codes.get`): The newest live codes across every store, optionally within one category. Good for “any new deals on…” questions.
