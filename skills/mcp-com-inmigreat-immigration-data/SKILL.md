# Inmigreat: U.S. immigration court and USCIS data

Immigration judges and courts (EOIR), USCIS stats by form and field office, TPS. Read-only.

Hosted MCP server `https://mcp.inmigreat.com/mcp`, listed in the official MCP registry as `com.inmigreat/immigration-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Inmigreat** (`data.immigration_data_search_inmigreat.search`): Find Inmigreat pages about U.S. immigration judges, immigration courts, USCIS forms and field offices, processing times, TPS countries, USCIS case statuses and guides. Returns titles, short descriptions and URLs (English and Spanish).
- **USCIS form statistics** (`data.immigration_data_get_uscis_form_statistics.get`): National USCIS figures for a form, quarter by quarter: applications received, approved, denied and pending, change in a year, and Inmigreat estimates (months to clear the pending cases at the current pace; share of approvals). Forms: I-485 (green card), I-130 (family petition), N-400 (citizenship), I-765 (work permit). Source: official USCIS reports.
- **TPS notices for a country** (`data.immigration_data_get_tps_country.get`): Temporary Protected Status (TPS) for a country: every Federal Register notice (designations, extensions, terminations and others) with dates, citation and official link, newest first. It never says whether a person has TPS.
- **Explain an immigration court term** (`data.immigration_data_explain_immigration_court_te.get`): Plain-language meaning (English and Spanish) of an immigration court (EOIR) term, such as Notice to Appear, master calendar hearing, individual hearing, in absentia, voluntary departure or relief, each checked against the EOIR Policy Manual.
