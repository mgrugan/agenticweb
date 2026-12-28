# CommercialRealEstate.loans — Janover Capital CRE Desk

Live CRE spreads (Agency, HUD, CMBS, LifeCo, Bank, Bridge, DSCR), deal sizing & quote intake.

Hosted MCP server `https://www.commercialrealestate.loans/mcp`, listed in the official MCP registry as `co.janover/commercialrealestate-loans`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's commercial mortgage rates** (`shopping.commercialrealestate_get_live_cre_rates.get`): Today's U.S. Treasury yields (5, 7 and 10-year), SOFR and WSJ Prime, with Janover Capital's indicative rate range for each loan type: Fannie Mae and Freddie Mac, FHA/HUD, life company, CMBS, bank and credit union, bridge, and DSCR loans on 1-4 unit rentals. HUD includes senior housing and healthcare. Use it when someone asks what commercial, multifamily or investment property mortgage rates are now. To size a loan, use size_cre_loan or compare_executions. Read-only, no personal information.
