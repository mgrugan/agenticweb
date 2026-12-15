# Merch Guy

Company merch with your logo: search apparel, see a mockup, get a real price and order.

Hosted MCP server `https://mcp.gomerchguy.com/mcp`, listed in the official MCP registry as `com.gomerchguy/merch-guy`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read or list verified Merch Guy orders** (`shopping.merch_guy_get_order_status.get`): Read one order_id, or omit order_id to list only this verified guest’s Merch Guy orders, newest first. In a chat that shows the Merch Guy panel call without account: the answer is in_panel, and the panel reads the orders with the proof it holds and tells you; do not ask for an email. With no panel, supply the same account proof as at submission. List defaults to 20, maximum 50; pass next_cursor as cursor for the next page. An order ID or cursor alone grants no access. Another verified guest gets NOT_FOUND for a foreign order and an empty list. If verification expired, request and verify a new 
