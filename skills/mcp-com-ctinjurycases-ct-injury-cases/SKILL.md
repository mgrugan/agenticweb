# CT Injury Cases

Connecticut personal injury litigation data: car accident cases, Hartford Judicial District.

Hosted MCP server `https://ctinjurycases.com/mcp`, listed in the official MCP registry as `com.ctinjurycases/ct-injury-cases`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Describe the dataset** (`data.ct_injury_cases_describe_dataset.get`): Start here. What the dataset covers (Connecticut Superior Court motor vehicle personal injury cases, Hartford Judicial District) and how current it is, every field, every stats metric and dimension, caveats, and example calls for each tool.
- **Search cases** (`data.ct_injury_cases_search_cases.search`): List auto-injury cases matching filters, in docket-number order, up to 50 per page. Use get_case for one case in full and stats for counts, rates and amounts across many.
- **Case statistics** (`data.ct_injury_cases_stats.get`): Compute one metric over cases (or motion rulings), optionally broken down by up to two dimensions and narrowed by filters. describe_dataset lists every metric and dimension and which unit each applies to. Groups of three or fewer cases are suppressed. At most 100 groups, largest first.
- **Search judges** (`data.ct_injury_cases_search_judges.search`): List judges by name and district, with case counts, most cases first. get_judge gives one judge in full.
- **Search law firms** (`data.ct_injury_cases_search_firms.search`): List law firms by name, side, district and size, most cases first. get_firm gives one firm in full.
- **Search attorneys** (`data.ct_injury_cases_search_attorneys.search`): List attorneys by name, firm, side and district, most cases first. get_attorney gives one attorney in full.
