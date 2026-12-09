# McClipFace

Free coupon codes, deals and sale prices for stores and products while your AI shops.

Hosted MCP server `https://mcclipface.com/mcp`, listed in the official MCP registry as `co.getclippy/clippy`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover deals for the shopper's interests** (`tools.clippy_discover_deals.get`): For open-ended shopping: a gift for someone, what's on sale, deals in a category or for an interest, or a store's current deals with no product named. Returns current deals in two modes: store (one named store's deals, store alone) or interests (categories or keywords; quick: true returns the most promising deals in seconds). Each offer carries a tracked buy link for the shopper and a match_reason saying why it matched.
- **Get the McClipFace guide for a step** (`tools.clippy_get_guide.get`): Returns McClipFace's usage notes, one section per call: current (read first: the current rules, which replace the 4.0.x text of the others where they differ), install, results, checkout, reporting, privacy or local. A 5.x McClipFace skill file carries these rules itself.
