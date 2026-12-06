# IRS Mileage Rates

Free IRS mileage rates by date, mileage deduction math and IRS mileage log rules. No login.

Hosted MCP server `https://ogarnio.com/api/rates/mcp`, listed in the official MCP registry as `com.ogarnio/mileage-rates`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **All IRS mileage rates** (`tools.mileage_rates_list_mileage_rates.get`): Every published IRS standard mileage rate period this service holds, newest first. Leave out purpose for all of them.
- **What a mileage log must show** (`tools.mileage_rates_mileage_log_requirements.get`): What the IRS asks a mileage log to contain (Publication 463): the details for each drive and each year, what is not deductible, and the standard-rate rules.
