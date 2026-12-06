# shopfetch

Did your AI pick the right product?

Hosted MCP server `https://shopfetch.ai/mcp`, listed in the official MCP registry as `ai.shopfetch/shopfetch`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check Pick** (`shopping.shopfetch_check_pick.get`): Did your AI pick the right product? Give the product your AI chose (its name and size, or its barcode) and your country, or the receipt on your order confirmation. shopfetch checks it is the real thing — same product, same size, same pack — against the record for your country, and says Barcode verified when the barcode is on the record, adding Claimed when the company behind it has claimed its record, with what was verified, where, when and under which rules. Price and stock are never taken from the record. Free for shoppers.
