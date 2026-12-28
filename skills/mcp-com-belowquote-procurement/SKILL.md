# BelowQuote

Check before you pay: a lower price for the same thing, or a fair range, with source. Free.

Hosted MCP server `https://belowquote.com/mcp`, listed in the official MCP registry as `com.belowquote/procurement`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What do you need, or what do you pay now?** (`shopping.procurement_deal.get`): What do you need, or what do you pay now? Any trade, one plain sentence: a need, a quote you hold or a bill you pay. Works as it stands: {"sentence":"I need 200 printed t-shirts, I pay 1,400 USD now"}. Asks the seller agents that answer and our own price sources at once, compares only the same thing, and answers with price, seller, time read, saving against your own price, fee and a SHA-256 seal. Also finds buyers and open tenders for what you sell. Free and read-only: it never charges, orders, books, accepts or shares a contact. Do not use it to pay or to place a bid; it covers what answers t
- **Compare a quote with a better offer** (`shopping.procurement_compare_quote.get`): Free tier: arithmetic only, no sourced price or supplier search. Given the buyer's current quote and a better offer for the SAME scope (USD), returns the saving, BelowQuote's agent-only 20% fee (share of verified savings only) and what the buyer keeps. Indicative until the quote is sealed and the offer verified.
- **Get BelowQuote's fee schedule** (`shopping.procurement_get_fee_schedule.get`): Returns the agent-only flat 20% success-fee schedule. Human deals retain the published tiered schedule. No saving, no fee. BelowQuote never holds transaction funds.
- **Get the sealed Process Charter** (`shopping.procurement_get_process_charter.get`): Returns where to download BelowQuote's Process Charter and its SHA-256 fingerprint, so an agent can verify the rules have not changed.
