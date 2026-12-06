# LowerScript Prescription Prices

Live Rx cash prices at nearby pharmacies in 8 US states + the free LowerScript card. Not insurance.

Hosted MCP server `https://www.lowerscript.com/.netlify/functions/mcp`, listed in the official MCP registry as `com.lowerscript/prices`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a drug** (`tools.prices_find_drug.search`): Resolve free-text drug wording (brand or generic, English or Spanish) to the canonical LowerScript/RxSense drug: its known dosage forms, strengths, and a typical fill quantity. Cost/availability lookup only — never a substitute drug, never a dose recommendation, never priced (use get_prices for a price). Returns a "try another name" message when nothing matches.
- **Get the LowerScript card** (`tools.prices_get_card.get`): The static LowerScript discount card: RxBIN/RxPCN/RxGRP codes, how to use it at the pharmacy counter, wallet-pass and card-page links, member support, and the exact compliance wording (not insurance, up to 80%). No lookup involved — always the same answer for a given language.
