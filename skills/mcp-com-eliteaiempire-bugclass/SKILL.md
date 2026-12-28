# BugClass

Static checks for silent-failure bugs in AI-written code: read plans and detector list.

Hosted MCP server `https://bugclass.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/bugclass`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **bugclass_plans** (`developer.bugclass_bugclass_plans.get`): Returns each plan with its monthly price in US dollars (null means contact sales), taken from the same data file the pricing page is built from. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://bugclass.eliteaiempire.com/pricing"}.
- **bugclass_about** (`developer.bugclass_bugclass_about.get`): What BugClass does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://bugclass.eliteaiempire.com/pricing"}.
- **bugclass_pricing** (`developer.bugclass_bugclass_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Keyed volume pricing is published at https://bugclass.eliteaiempire.com/pricing"}.
- **get_checkout_link** (`developer.bugclass_get_checkout_link.get`): Get the live buy link (Empire Security Business). Opening it creates a Stripe Checkout session; this tool itself creates no session and charges nothing.
