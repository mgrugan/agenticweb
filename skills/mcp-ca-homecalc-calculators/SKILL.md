# HomeCalc — Canadian Mortgage & Tax Calculators

34 read-only Canadian mortgage, tax and home-buying tools, including nationwide LTT coverage.

Hosted MCP server `https://homecalc.ca/api/mcp`, listed in the official MCP registry as `ca.homecalc/calculators`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Canadian Income Tax & Take-Home Calculator** (`tools.calculators_income_tax.get`): 2026 Canadian federal + provincial income tax, CPP/QPP, EI, QPIP (Quebec), Ontario surtax and Health Premium where applicable, and take-home pay, for any province.
- **Canadian Capital Gains Tax Calculator** (`tools.calculators_capital_gains_tax.get`): Estimate Canadian capital gains tax on real estate, stocks, crypto, a business or a rental: 50% inclusion, principal-residence exemption, LCGE for QSBC shares, capital losses and rental CCA recapture. The gain is taxed on top of other income with the income_tax engine (credits, Ontario surtax + Health Premium, Quebec abatement; no AMT).
- **Mortgage Affordability Calculator (Canada)** (`tools.calculators_mortgage_affordability.get`): Maximum home price a Canadian buyer qualifies for: the highest price that keeps GDS (39%) and TDS (44%) within limits at the OSFI stress-test rate, honouring the Dec-2024 minimum down payment tiers and the $1.5M CMHC insurability ceiling. Returns max price, max mortgage, CMHC premium, monthly payment and GDS/TDS.
