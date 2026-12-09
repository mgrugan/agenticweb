# Geo-Parity

Cost of living, fair global pay, healthcare costs, nomad visas and tax residency. Free, no key.

Hosted MCP server `https://geo-parity.com/api/mcp`, listed in the official MCP registry as `com.geo-parity/geo-parity`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate Purchasing Power Parity** (`tools.geo_parity_calculate_ppp.get`): Given a US-denominated annual income and a target country code, returns the effective local purchasing power (income / pppIndex), the lifestyle equilibrium cost (income * pppIndex), and the purchasing power ratio (1 / pppIndex). Figures use real PPP data (World Bank, IMF, OECD, Penn World Table) relative to a US baseline of 1.0.
- **Compare contractor vs employee net take-home** (`tools.geo_parity_compare_contract.get`): Compute gross-to-net parity between a self-employed contractor hourly rate and an employee (W2/EOR) hourly rate, accounting for self-employment/income tax and self-paid health insurance, and return the break-even contractor rate. Uses transparent effective-rate tax presets per country, all overridable. Estimates only — not tax advice.
- **Compute the required freelance hourly rate** (`tools.geo_parity_required_rate.get`): Given a desired annual net income, compute the freelance hourly and day rate required after taxes, self-paid health insurance, weeks off, and billable utilization. Uses the same per-country effective-rate presets as compare_contract; all overridable. Estimates only — not tax advice.
