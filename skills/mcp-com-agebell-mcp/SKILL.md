# AgeBell

trustworthy, verified, and vetted Senior Living data for AI agents and healthcare platforms.

Hosted MCP server `https://agebell.com/mcp`, listed in the official MCP registry as `com.agebell/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_communities** (`data.mcp_search_communities.search`): Search Virginia assisted living, adult day and CMS-certified nursing home source records. Filter by mailing city, ZIP, source category, keyword, or observed VDSS qualification. Use special_care_unit=true for positive Virginia DSS listings relevant to memory care inquiries. No live availability or verified price. Dated state license observations are not current status.
- **search_markets** (`data.mcp_search_markets.search`): Source record counts by Virginia mailing city, not cost benchmarks.
- **search_advisors** (`data.mcp_search_advisors.search`): Discover verified advisor records by city slug or ZIP as profiles become available. An empty feed does not mean no local advisors.
- **search_campuses** (`data.mcp_search_campuses.search`): Discover one result per current canonical AgeBell profile, using explicit reviewed campus groups or singleton source records. All filters must match the same member; returns every member and matched_source_record_ids. q also matches reviewed shared names. Official care_type and qualification filters do not use provider-reported offerings. Campus-wide pricing, availability, licensing and ratings are unknown; member state license observations are historical.
- **search_advisor_profiles** (`data.mcp_search_advisor_profiles.search`): Discover consented public individual advisor and organization source profiles separately from the verified-only advisor feed. Filter by kind, service-area city or keyword. Published affiliation counts are not total team size; zero does not establish absence.
