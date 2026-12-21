# County X-Dates

Insurance x-dates: businesses whose policy ends soon, with the insurer and a call plan per row.

Hosted MCP server `https://countyxdates.com/mcp/sample`, listed in the official MCP registry as `com.countyxdates/lists`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What this list holds** (`tools.lists_my_list.get`): Says which list, counties and dates this County X-Dates link opens, with the row count. Call it first.
- **Find policies** (`tools.lists_find_policies.search`): Finds businesses on the list by when their insurance policy ends, where they are, who insures them and how big they are. Each row has the end date, days left, business, phone, address, insurer, agency and premium where the state records them. Sorted by end date unless sort says otherwise.
- **Count policies** (`tools.lists_count_policies.get`): Counts the matching policies, grouped by month, insurer, county, city or trade. Use it for questions such as which insurer holds the most, or which month is busiest.
