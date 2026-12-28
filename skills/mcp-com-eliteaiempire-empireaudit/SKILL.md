# Empire Audit

Tamper-evident audit ledger for AI actions: read plans and verification facts.

Hosted MCP server `https://empireaudit.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/empireaudit`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **auditledger_plans** (`tools.empireaudit_auditledger_plans.get`): Returns each plan with its monthly price in US dollars (null means not on sale yet), taken from the same data file the pricing page is built from. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empireaudit.eliteaiempire.com/pricing"}.
- **auditledger_about** (`tools.empireaudit_auditledger_about.get`): What Audit Ledger does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empireaudit.eliteaiempire.com/pricing"}.
- **auditledger_pricing** (`tools.empireaudit_auditledger_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://empireaudit.eliteaiempire.com/pricing"}.
- **get_checkout_link** (`tools.empireaudit_get_checkout_link.get`): Get the checkout page that sells Audit Ledger today. The standalone Starter, Pro and Enterprise plans are not on sale yet: Empire Security Complete includes Audit Ledger. Does not create a Stripe session or charge a card.
