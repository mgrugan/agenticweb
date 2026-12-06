# PermitInfoBroker

Daily US building permits for 30 cities and counties. Free counts; records paid per call via x402.

Hosted MCP server `https://permitinfobroker.com/mcp`, listed in the official MCP registry as `com.permitinfobroker/permits`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List coverage** (`tools.permits_list_coverage.get`): List covered US cities and counties (ids, names, permit counts, newest permit date, and how often their records include zip, location, job value, contractor and phone), permit categories and prices. Free.
- **Sample permit records** (`tools.permits_sample_permits.get`): Three real permit records from 30-60 days ago for one area (optionally one category), to see the data before paying. Free.
- **Permit counts by category** (`tools.permits_permit_stats.get`): Count building permits issued in the last N days (1-90) by category, for one area or all. Free.
- **Permit trend for a category** (`tools.permits_permit_trends.get`): Daily permit counts and the busiest cities and zip codes for one category over the last N days. Free.
- **Count matching permits** (`tools.permits_count_permits.get`): How many permits match a search (area, category, city, zip, distance, multi-trade projects, dates, minimum value) before paying for the records. Free.
