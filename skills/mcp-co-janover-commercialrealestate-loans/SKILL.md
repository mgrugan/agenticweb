# CommercialRealEstate.loans — Janover Capital CRE Desk

Live CRE spreads (Agency, HUD, CMBS, LifeCo, Bank, Bridge, DSCR), deal sizing & quote intake.

Hosted MCP server `https://www.commercialrealestate.loans/mcp`, listed in the official MCP registry as `co.janover/commercialrealestate-loans`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get live CRE, multifamily & 1-4 unit investor benchmark rates and spreads** (`shopping.commercialrealestate_get_live_cre_rates.get`): Returns current U.S. Treasury yields (5Y, 7Y, 10Y), SOFR (O/N and 30-day average), WSJ Prime, and indicative senior-debt spreads and all-in coupon ranges from Janover Capital LLC across Agency (Fannie Mae DUS/Small Loans & Freddie Mac Conventional Small ($2M-$10M, 5-50 units) & Optigo), FHA/HUD (223(f), 221(d)(4) with 25 bps flat multifamily MIP, and Section 232 healthcare), Life Company, CMBS, Bank/Credit Union, Bridge, and 1-4 Unit Investor DSCR & Rental Portfolio executions. Use whenever a user asks for current commercial, multifamily, or investment-property mortgage rates.
