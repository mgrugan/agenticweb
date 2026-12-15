# SunList: Canada Sunshine List

Read-only search and pay stats for Canada's Sunshine Lists across ON, BC, AB, MB, and NB.

Hosted MCP server `https://sunlist.ca/mcp`, listed in the official MCP registry as `ca.sunlist/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Sunshine List** (`search.mcp_search_sunshine_list.search`): Search Canada public-sector salary disclosures across Ontario (1996-2025), BC (2007-2026), Alberta (2019-2025), Manitoba (2020-2025), and New Brunswick (2020-2025) by person name, employer, Canadian acronym/synonym (e.g. TTC, OPP, UofT, AHS, UBC, WRHA, RN), or job title. Returns exact SQL/FTS5 matches and canonical sunlist.ca URLs.
- **Compare a Salary** (`search.mcp_compare_salary.get`): Compute exact percentile rank on the latest Sunshine List for Ontario (default), Manitoba, Alberta, or British Columbia (plus optional Ontario sector) and Bank of Canada CPI 1996 inflation-adjusted equivalent.
- **Ontario Salary Trends** (`search.mcp_get_ontario_trends.get`): Fetch pre-calculated verified Ontario Sunshine List trend datasets: 1996-vs-2025 inflation history, biggest YoY changes, rookies, 25+ year veterans, or audited taxable benefits.
