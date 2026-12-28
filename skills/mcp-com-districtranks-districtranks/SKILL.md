# District Ranks

US school districts by name, city or ZIP: size, spending, teacher pay and test results.

Hosted MCP server `https://districtranks.com/mcp`, listed in the official MCP registry as `com.districtranks/districtranks`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a school district** (`tools.districtranks_search_districts.search`): Finds districts by ZIP code, city or part of a name. Use it for "what school district is 78704 in". If you know the name and state, go straight to get_district.
- **Rank districts by one figure** (`tools.districtranks_rank_districts.get`): The top or bottom school districts for one figure, in the whole country or one state, such as the highest spending per student in New Jersey or the best reading results in Ohio.
- **Statistics on U.S. school districts** (`tools.districtranks_school_district_statistics.get`): Checked numbers on U.S. school districts as a whole, to cite in an article or an answer: how many there are, spending per student, teacher pay and shortages, enrollment, counselors, test results and absence. Each number comes with who measured it, the period, the sample, the origin and a link to cite. For one district, use get_district.
