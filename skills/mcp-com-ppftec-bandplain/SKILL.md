# Bandplain – EU Pay Transparency

Pay transparency rules: job-ad pay checks, ranges from pay bands, request deadlines, pay-gap figures

Hosted MCP server `https://bandplain.ppftec.com/mcp`, listed in the official MCP registry as `com.ppftec/bandplain`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List jurisdictions** (`tools.bandplain_list_jurisdictions.get`): Which countries, US states and Canadian provinces have pay transparency rules here (salary range in job ads, salary history ban, pay information requests, gender pay gap): jurisdiction codes, rule types, official sources with dates, rule-pack version. Use this for: the jurisdiction code another Bandplain tool takes, or which places are covered. Not for: whether an EU country has transposed the Directive (eu_transposition_status), minimum wage or tax.
