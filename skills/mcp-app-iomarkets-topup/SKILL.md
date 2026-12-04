# app.iomarkets/topup

Travel eSIMs and mobile top-ups paid in USDC via x402.

Hosted MCP server `https://iomarkets.app/mcp`, listed in the official MCP registry as `app.iomarkets/topup`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_offers** (`travel.topup_list_offers.get`): Browse purchasable offers: mobile top-ups, travel eSIMs, prepaid bills, or international payment corridors (bank / mobile money / UPI) for a country. Free. Prices shown are indicative; the quote fixes them.
- **verify_receipt** (`travel.topup_verify_receipt.get`): Verify an ed25519-signed receipt: the signature, and — unless you pass onChain:false — both txids against an Algorand indexer. Give it an orderId to check one of this service's own orders, or a receipt object to check ANY receipt in this format, including one issued by another server.
- **ledger** (`travel.topup_ledger.get`): Public delivery ledger: totals, delivered-or-refunded %, volume, countries, recent orders.
