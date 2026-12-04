# LoanPilotAI

LoanPilotAI helps you understand mortgage programs, learn about eligibility requirements, and naviga

Hosted MCP server `https://loanpilotai.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/loanpilotai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_pricing** (`tools.loanpilotai_get_pricing.get`): Free tools and Pro ($12/month or $120/year): Saved scenarios, Weekly national average rate alerts from the public Freddie Mac PMMS survey, PDF comparison of your own scenarios.
- **get_mortgage_rates** (`tools.loanpilotai_get_mortgage_rates.get`): Latest Freddie Mac PMMS national average 30-year and 15-year fixed rates (public data, not a lender quote).
- **get_checkout_link** (`tools.loanpilotai_get_checkout_link.get`): Return the hosted checkout URL to buy a plan (pro_monthly or pro_yearly). The buyer completes payment on Stripe; nothing is charged by calling this.
