# MaliMoney Calculators

30+ tested personal-finance calculators: retirement odds, Roth, Social Security, debt, FIRE.

Hosted MCP server `https://malimoney.com/v1/mcp`, listed in the official MCP registry as `com.malimoney/calculators`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Auto Loan** (`finance.calculators_auto_loan.get`): Calculates an auto loan's financed amount and monthly payment, accounting for sales tax, down payment, and trade-in value. Use when estimating vehicle financing costs.
- **Cd Hysa Growth** (`finance.calculators_cd_hysa_growth.get`): Projects savings growth from a starting balance and monthly contributions using an effective APY. Use when estimating CD or high-yield savings account growth.
- **Coast Fire** (`finance.calculators_coast_fire.get`): Estimates how much must be invested today to grow to a retirement target without further contributions. Use to assess Coast FIRE readiness given retirement spending, age, return, and withdrawal assumptions.
- **Compound Interest** (`finance.calculators_compound_interest.get`): Projects the future value of a starting balance and monthly contributions with monthly compounding. Use to estimate investment growth over a specified time horizon.
- **Credit Card Payoff** (`finance.calculators_credit_card_payoff.get`): Estimates the payoff time, total interest, and total payments for a credit card balance with a fixed monthly payment. Use to evaluate a repayment plan or identify a payment that cannot cover monthly interest.
- **Emergency Fund** (`finance.calculators_emergency_fund.get`): Calculates an emergency savings target, current expense coverage, and remaining funding gap. Use to plan an emergency fund and estimate funding time from monthly contributions.
