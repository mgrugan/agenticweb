# Free100EcommerceLeads

Check ecommerce store contact coverage by country, platform and company size.

Hosted MCP server `https://free100ecommerceleads.com/api/mcp`, listed in the official MCP registry as `com.free100ecommerceleads/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries, platforms and sizes covered** (`shopping.mcp_list_coverage.get`): The countries, ecommerce platforms and technologies (shown as industries), company-size bands and US states Free100EcommerceLeads has online-store contacts for. Use it to answer "do you cover X" questions and to resolve a name before check_coverage. Returns lists only; it never returns record counts or contacts, which are on the site.
- **Check a filter combination** (`shopping.mcp_check_coverage.get`): Whether a combination of country, industry, company size and US state is covered, with the canonical names and a link to that search on the site. Use it for "do you have Shopify store contacts in Germany" or "small online stores in Texas". Limitation: says covered or not; the number of matching records and the records themselves are shown on the site, not here.
- **How Free100EcommerceLeads works** (`shopping.mcp_how_it_works.get`): What Free100EcommerceLeads is (contacts for online stores), what a record contains, how the daily allowance works, and the links to the site, the API docs and the removal form. Use it when the user asks how to get ecommerce store contacts from Free100EcommerceLeads. Returns text and links only.
