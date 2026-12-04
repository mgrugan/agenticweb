# Life Strategist

Private life strategy and decision coaching

Hosted MCP server `https://lifestrategist.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/lifestrategist`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lifestrategist_slots** (`tools.lifestrategist_lifestrategist_slots.get`): Pass type=free for the intro call or type=session for a paid session. Returns the open slots. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Session prices are published at https://lifestrategist.eliteaiempire.com/pricing.json"}.
- **lifestrategist_about** (`tools.lifestrategist_lifestrategist_about.get`): What Life Strategist does and what is free Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Session prices are published at https://lifestrategist.eliteaiempire.com/pricing.json"}.
- **lifestrategist_pricing** (`tools.lifestrategist_lifestrategist_pricing.get`): Where prices live and what costs nothing Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Session prices are published at https://lifestrategist.eliteaiempire.com/pricing.json"}.
- **lifestrategist_book_session** (`tools.lifestrategist_lifestrategist_book_session.get`): Pass plan=session, package, monthly, yearly or gift. Returns the buy URL (it opens Stripe Checkout; nothing is charged until a person pays) and the next open session times. Pricing: {"unit": "call", "price_usd": 0, "free_quota": "200 per day per IP", "note": "Session prices are published at https://lifestrategist.eliteaiempire.com/pricing.json"}.
- **Pricing** (`tools.lifestrategist_list_pricing.get`): Current plans and prices in USD: plan, interval, amount_usd, currency, what_you_get. No account needed.
- **Checkout link** (`tools.lifestrategist_get_checkout_link.get`): Checkout URL for a plan. With no arguments: the main paid plan. Where the site supports it the URL is a Stripe-hosted Checkout session (created unpaid; a human pays, nothing is charged by this tool). A free plan is only returned when the plan is requested or the company sells nothing else.
