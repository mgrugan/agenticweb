# HUD232.loan — FHA Section 232 Healthcare & Senior Housing

Live HUD Sec. 232 ALF/SNF/memory care rates, 1.45x DSCR sizing & LEAN lender quote intake.

Hosted MCP server `https://www.hud232.loan/mcp`, listed in the official MCP registry as `co.janover/hud232-loan`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get live FHA/HUD multifamily & healthcare benchmark rates, spreads & MIP** (`tools.hud232_loan_get_live_hud_rates.get`): Returns live U.S. 10-Year Treasury and SOFR benchmarks plus Janover Capital's indicative FHA/HUD 223(f), 221(d)(4), 223(a)(7), and Section 232 healthcare spreads and MIP schedules (25 bps flat multifamily MIP per Oct 2025 90 FR 45789; separate Section 232 healthcare MIP). Read-only, zero PII.
- **Size an FHA/HUD 223(f), 221(d)(4), 223(a)(7), or Section 232 loan** (`tools.hud232_loan_size_hud_loan.get`): Sizes an FHA/HUD-insured multifamily or healthcare loan across DSCR and LTV/LTC limits using live 10-Year Treasury rates, 35-yr/40-yr fully amortizing constants, and exact multifamily (25 bps flat) vs. Section 232 healthcare MIP rules. Read-only estimate, zero PII.
