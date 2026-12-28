# HUD223f.loans — FHA Section 223(f) Acquisition & Refi Desk

Live HUD 223(f) 35-yr fixed rates (25bp flat MIP), 87-90% LTV sizing & MAP quote intake.

Hosted MCP server `https://www.hud223f.loans/mcp`, listed in the official MCP registry as `co.janover/hud223f-loans`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's HUD multifamily and healthcare loan rates** (`places.hud223f_loans_get_live_hud_rates.get`): Today's 10-year Treasury yield and SOFR, with Janover Capital's indicative rates and the mortgage insurance premium for FHA/HUD loans: 223(f) to buy or refinance, 221(d)(4) to build or substantially rehabilitate, 223(a)(7) to refinance an existing HUD loan, and Section 232 for senior housing and healthcare. Use it when someone asks what HUD rates or insurance premiums are now. To size a loan, use size_hud_loan. Read-only, no personal information.
- **Size a HUD multifamily or healthcare loan** (`places.hud223f_loans_size_hud_loan.get`): How large an FHA/HUD-insured loan a property supports: 223(f) to buy or refinance, 221(d)(4) to build or substantially rehabilitate, 223(a)(7) to refinance an existing HUD loan, or Section 232 for senior housing and healthcare. Give the net operating income and, if known, the value or total cost. Returns the estimated maximum loan, what limits it, the rate, the mortgage insurance premium and the monthly payment. Read-only, no personal information.
