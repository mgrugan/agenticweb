# Free100StartupLeads

Check startup contact coverage by country, category and company size.

Hosted MCP server `https://free100startupleads.com/api/mcp`, listed in the official MCP registry as `com.free100startupleads/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries, industries and sizes covered** (`tools.mcp_list_coverage.get`): The countries, startup categories, company-size bands and US states Free100StartupLeads has startup contacts for. Use it to answer "do you cover X" questions and to resolve a category name before check_coverage. Returns lists only; it never returns record counts or contacts, which are on the site.
- **Check a filter combination** (`tools.mcp_check_coverage.get`): Whether a combination of country, startup category, company size and US state is covered, with the canonical names and a link to that search on the site. Use it for "do you have fintech startups" or "small startups in Texas". Limitation: says covered or not; the number of matching records and the records themselves are shown on the site, not here.
- **How Free100StartupLeads works** (`tools.mcp_how_it_works.get`): What Free100StartupLeads is, what a record contains, how the daily allowance works, and the links to the site, the API docs and the removal form. Use it when the user asks how to get contacts from Free100StartupLeads. Returns text and links only.
