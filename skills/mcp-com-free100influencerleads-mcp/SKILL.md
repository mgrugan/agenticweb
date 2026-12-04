# Free100InfluencerLeads

Check influencer contact coverage by country, creator category and follower band.

Hosted MCP server `https://free100influencerleads.com/api/mcp`, listed in the official MCP registry as `com.free100influencerleads/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries, categories and follower bands covered** (`tools.mcp_list_coverage.get`): The countries, Instagram creator categories, follower bands and US states Free100InfluencerLeads has micro-influencer contacts for (accounts with 100 to 5,000 followers). Use it to answer "do you cover X" questions and to resolve a name before check_coverage. Returns lists only; it never returns record counts or contacts, which are on the site.
- **Check a filter combination** (`tools.mcp_check_coverage.get`): Whether a combination of country, creator category, follower band and US state is covered, with the canonical names and a link to that search on the site. Use it for "do you have fitness creators in the US" or "accounts with 500 to 1,000 followers". Limitation: says covered or not; the number of matching records and the records themselves are shown on the site, not here.
- **How Free100InfluencerLeads works** (`tools.mcp_how_it_works.get`): What Free100InfluencerLeads is, what a record is, how the daily allowance works, and the links to the site, the API docs and the removal form. Use it when the user asks how to get micro-influencer contacts from Free100InfluencerLeads. Returns text and links only.
