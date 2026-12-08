# EORBench employer of record data

Read-only EOR provider prices and employer costs by country, each with source URL and check date.

Hosted MCP server `https://eorbench.com/mcp`, listed in the official MCP registry as `com.eorbench/eor-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered countries** (`data.eor_data_list_countries.get`): Countries EORBench covers, with currency, the year of the employer rates and the date the data was last checked.
- **List EOR providers** (`data.eor_data_list_eor_providers.get`): Employer of record providers with their published starting price, billing basis, deposit rule, one-time fees, contractor fee and coverage of a country, each with source URL and check date. Prices are published starting prices, not quotes.
