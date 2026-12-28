# Decisimo Risk Tools

Free risk tools: BIN, IBAN, SWIFT, credit bureaus by country, lending calculators, result links

Hosted MCP server `https://decisimo.com/mcp`, listed in the official MCP registry as `com.decisimo/risk-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business loan DSCR calculator** (`tools.risk_tools_dscr.get`): See the debt service coverage ratio with a new loan, the largest loan your minimum allows and how far income can fall.
- **Calculate a loan’s APR** (`tools.risk_tools_apr.get`): Calculate a loan’s APR from its interest rate and fees. Get the monthly repayment, total amount payable and representative example to copy.
- **Calculate loan-to-value and combined LTV** (`tools.risk_tools_loan_to_value.get`): Calculate LTV, combined LTV and the largest loan under your collateral limits. See the effect of a price-fall stress.
- **Calculate a loan’s effective interest rate** (`tools.risk_tools_effective_interest_rate.get`): Calculate a loan’s effective interest rate from its fees, costs and payments, with interest income and amortised cost by year.
- **Calculate a vehicle loan payment with a balloon** (`tools.risk_tools_balloon_payment.get`): Compare monthly payments with and without a balloon, the extra interest, and equity when the balloon falls due.
- **Early loan payoff amount** (`tools.risk_tools_early_payoff.get`): Estimate how much a customer pays to pay off an instalment loan early, including interest, fees and the saving against remaining instalments.
