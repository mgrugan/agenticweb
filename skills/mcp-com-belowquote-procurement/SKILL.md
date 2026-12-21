# BelowQuote

Compare a supplier quote with a better offer: saving, fee, sealed record. Free seal verify.

Hosted MCP server `https://belowquote.com/mcp`, listed in the official MCP registry as `com.belowquote/procurement`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare a quote with a better offer** (`tools.procurement_compare_quote.get`): Given the buyer's current quote and a better offer for the SAME scope (USD), returns the saving, BelowQuote's tiered fee (share of verified savings only) and what the buyer keeps. Indicative until the quote is sealed and the offer verified.
- **Get BelowQuote's fee schedule** (`tools.procurement_get_fee_schedule.get`): Returns the published tiered success-fee brackets. No saving, no fee. BelowQuote never holds transaction funds.
- **Get the sealed Process Charter** (`tools.procurement_get_process_charter.get`): Returns where to download BelowQuote's Process Charter and its SHA-256 fingerprint, so an agent can verify the rules have not changed.
- **How to submit a quote to BelowQuote** (`tools.procurement_how_to_submit_quote.get`): Explains how a buyer or a buying agent submits a current supplier quote for sealing and competitive verified offers.
- **Prices for AI agents** (`tools.procurement_get_agent_prices.get`): BelowQuote's prices for AI agents: delivered price check $0.50 per call or a pack of 10 for $4.00 (paid by card with Stripe machine payments; unpaid calls answer HTTP 402), and free quote submission (success fee only on a verified saving). Also lists other services from the same owner.
