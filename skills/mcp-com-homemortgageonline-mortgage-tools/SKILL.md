# HomeMortgageOnline mortgage tools

Read-only mortgage calculators and the site's published rate snapshot.

Hosted MCP server `https://homemortgageonline.com/mcp`, listed in the official MCP registry as `com.homemortgageonline/mortgage-tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **mortgage_payment** (`tools.mortgage_tools_mortgage_payment.get`): Monthly principal, interest, taxes, insurance, and HOA from the HomeMortgageOnline mortgage calculator. Missing inputs return "not available". Not a quote.
- **affordability** (`tools.mortgage_tools_affordability.get`): Home price search from the affordability calculator. Every input is required. The page defaults (36% DTI, 30 years, 7.21% as of November 25, 2026) are not filled in. Missing inputs return "not available".
- **refinance_break_even** (`tools.mortgage_tools_refinance_break_even.get`): Break-even months from the refinance page: closing costs divided by monthly savings, rounded up. Or pass both loans and the principal-and-interest formula supplies the savings. Missing inputs return "not available".
- **amortization_schedule** (`tools.mortgage_tools_amortization_schedule.get`): Fixed-payment amortization using the mortgage calculator payment and the PMI calculator's balance step. Pass loanAmount, or price and downPayment. Schedule rows over 360 months return "not available".
- **pmi_estimate** (`tools.mortgage_tools_pmi_estimate.get`): Monthly PMI, LTV, and the removal walk from the PMI calculator. Missing inputs return "not available". The page mortgage-rate field starts at 7.21%, the November 25, 2026 Freddie Mac PMMS 30-year average, and that default is not filled in. The PMI rate is not a lender quote.
- **closing_costs** (`tools.mortgage_tools_closing_costs.get`): Cash to close from the closing-cost calculator. All fee inputs are required. Missing inputs return "not available". Not a Loan Estimate.
