# Free100Leads

Check B2B contact coverage by country, industry, company size and US state.

Hosted MCP server `https://free100leads.com/api/mcp`, listed in the official MCP registry as `com.free100leads/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries, industries and sizes covered** (`tools.mcp_list_coverage.get`): The countries, industries, company-size bands and US states Free100Leads has B2B contacts for. Use it to answer "do you cover X" questions and to resolve a name before check_coverage. Returns lists only; it never returns record counts or contacts, which are on the site.
- **Check a filter combination** (`tools.mcp_check_coverage.get`): Whether a combination of country, industry, company size and US state is covered, with the canonical names and a link to that search on the site. Use it for "do you have fintech contacts in Germany" or "small companies in Texas". Limitation: says covered or not; the number of matching records and the records themselves are shown on the site, not here.
- **How Free100Leads works** (`tools.mcp_how_it_works.get`): What Free100Leads is, what a record contains, how the daily allowance works, and the links to the site, the API docs and the removal form. Use it when the user asks how to get contacts from Free100Leads. Returns text and links only.
