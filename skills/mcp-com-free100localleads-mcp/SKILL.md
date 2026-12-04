# Free100LocalLeads

Check local business contact coverage by country, category and US state.

Hosted MCP server `https://free100localleads.com/api/mcp`, listed in the official MCP registry as `com.free100localleads/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries, industries and sizes covered** (`places.mcp_list_coverage.get`): The countries, business categories, company-size bands and US states Free100LocalLeads has local business contacts for. Use it to answer "do you cover X" questions and to resolve a name before check_coverage. Returns lists only; it never returns record counts or contacts, which are on the site.
- **Check a filter combination** (`places.mcp_check_coverage.get`): Whether a combination of country, industry, company size and US state is covered, with the canonical names and a link to that search on the site. Use it for "do you have restaurant contacts in Germany" or "small businesses in Texas". Limitation: says covered or not; the number of matching records and the records themselves are shown on the site, not here.
- **How Free100LocalLeads works** (`places.mcp_how_it_works.get`): What Free100LocalLeads is, what a record contains, how the daily allowance works, and the links to the site, the API docs and the removal form. Use it when the user asks how to get local business contacts from Free100LocalLeads. Returns text and links only.
