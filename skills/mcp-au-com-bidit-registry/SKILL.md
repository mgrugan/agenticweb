# au.com.bidit/registry

Does this retailer take offers, and does it price match? Verified answers, checked by a person.

Hosted MCP server `https://registry.bidit.com.au/api/mcp`, listed in the official MCP registry as `au.com.bidit/registry`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Retailers with a verified price-match policy** (`shopping.registry_retailers_that_price_match.get`): Returns the retailers whose price-match policy a person has verified, optionally filtered by category and country, each with its terms and policy page. A retailer absent from the list is unverified, not a no.
- **Find products at retailers that take offers or price match** (`shopping.registry_find_products.search`): Searches the products the Registry has pulled from its retailers' own catalogues (Shopify stores, up to 500 products each) and returns each hit with its price, its page at the store, when it was last seen, and the store's verified facts: whether it accepts offers (true only when the store is in the engine's live list) and whether it price matches (yes or no only after a person verified the policy; unknown otherwise). Filter by country, a ceiling on price, only stores that take offers, or only stores with a verified price-match policy. Prices and availability are as of last_seen_at; confirm on 
