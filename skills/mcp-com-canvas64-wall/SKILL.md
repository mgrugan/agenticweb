# Canvas64

Canvas64 profiles on Base: live prices, purchase rules, and unsigned buyout calls.

Hosted MCP server `https://canvas64.com/api/mcp`, listed in the official MCP registry as `com.canvas64/wall`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read the wall** (`tools.wall_get_wall.get`): All 64 cells of the Canvas64 wall, A1 to H8: who owns each (name and wallet), its step, what it was bought for, what buying it out costs now, and the owner's links. Use it to find free cells, the cheapest cell, the priciest cells or a creator on the wall.
- **Price a step** (`tools.wall_quote.get`): The Canvas64 price model for one step of any cell: its price, what its owner gets when bought out, their royalty on every later sale, and optionally how much that royalty has paid once the cell reaches a later step. Prices rise 1.65x per step from $30, with no cap.
- **The rules** (`tools.wall_get_rules.get`): The rules of Canvas64 in a few quotable sentences: the price formula, the payout, the royalty, the contract and network, the services a cell links to, the audit status and the docs.
