# Uku Palgakalkulaator

Estonian payroll: gross, net, employer cost, holiday pay, sick benefit, working days. With sources.

Hosted MCP server `https://getuku.com/mcp/palgakalkulaator/`, listed in the official MCP registry as `com.getuku/palgakalkulaator`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estonian payroll tax rates for a year** (`tools.palgakalkulaator_get_rates.get`): Return every Estonian payroll tax rate and threshold for a year: income tax, basic exemption (general and pension age), social tax and its monthly minimum, unemployment insurance (employee and employer), II pillar rates, III pillar tax-free limit, minimum wage. Each comes with its legal status (published act or budget bill), the date the sources were last checked, and source URLs.
- **Estonian public holidays and working days** (`tools.palgakalkulaator_list_working_days.get`): List Estonian public holidays (riigipühad and rahvuspüha, with Estonian and English names) for a year or one month, 2015–2040, with the number of calendar days, working days (Monday to Friday minus public holidays) and working hours at 8 hours a day; for a whole year also a row per month. Use it for the monthly working-time norm (normtunnid), payroll by working days, or planning holidays around public holidays. Shortened working days before some public holidays are not taken off the hours.
