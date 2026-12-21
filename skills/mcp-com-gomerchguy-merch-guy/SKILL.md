# Merch Guy

Company merch with your logo: search apparel, see a mockup, get a real price and order.

Hosted MCP server `https://mcp.gomerchguy.com/mcp`, listed in the official MCP registry as `com.gomerchguy/merch-guy`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read or list verified Merch Guy orders** (`shopping.merch_guy_get_order_status.get`): Use this when the buyer asks about an order or wants their recent orders. Omit order_id to list them and use next_cursor for more. Leave account to the panel if shown, or provide verified account otherwise. Follow next_note, shipping_note, approval_note and amendment_note, and never say $0 or free for unconfirmed shipping. Only payment.status=paid confirms payment. The buyer opens pay_url and an agent never pays. Don't use to change or place an order.
