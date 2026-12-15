# FormD Radar — SEC Form D Startup Raises

Live SEC EDGAR Form D operating-startup raises with 80%+ pooled funds and REITs auto-stripped.

Hosted MCP server `https://formd.listingrail.com/mcp`, listed in the official MCP registry as `com.listingrail.formd/formd-radar`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get live SEC Form D feed statistics** (`tools.formd_radar_get_feed_stats.get`): Return live FormD Radar database coverage: total SEC EDGAR Form D XML filings parsed, verified operating startups count, pooled funds/REITs auto-stripped count, latest filing date, top operating industries, and top US states. Free, no API key required.
- **List active operating-startup industries and US states** (`tools.formd_radar_list_industries_and_states.get`): List all active SEC Form D operating-startup industry groups and US state codes with filing counts and directory URLs. Call this before search_startup_raises to use exact industry and state filter values. Free, no API key required.
- **Search SEC Form D operating-startup funding raises** (`tools.formd_radar_search_startup_raises.search`): Query live newly funded US operating startups parsed from official SEC EDGAR Form D XML filings (pooled funds, hedge funds, PE/VC vehicles, SPVs, and REITs automatically stripped). Filter by industry, US state (2-letter code like CA, NY, TX), minimum/maximum raise amount in USD, keyword search (company, city, executive), and sort order (largest_7d or latest). Works free without an API key for up to 10 preview rows (surnames and domains masked); pass an active FormD Radar API key for unredacted executive rosters, inferred domains, and up to 100 rows.
- **Get 10 unredacted sample startup raises in Clay/HubSpot CSV format** (`tools.formd_radar_get_sample_leads_csv.get`): Return 10 live, unredacted operating-startup SEC Form D raises formatted as CRM-ready CSV (company_name, filed_date, state, city, amount_sold, primary_exec_name, primary_exec_title, inferred_domain, sec_url) so you can verify schema quality for Clay, HubSpot, or Apollo before subscribing. Free, no API key required.
