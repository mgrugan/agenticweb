# Swiss & EU Public Data & Compliance MCP Server

Swiss Zefix KYB, Building Energy/Solar (BFS GWR), revDSG Auditor, TED Tenders, openFDA & EU Grants.

Hosted MCP server `https://api.lebediev.ch/mcp`, listed in the official MCP registry as `ch.lebediev/swiss-data-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Swiss Zefix Commercial Register & UID Search** (`data.swiss_data_tools_swiss_zefix_search.search`): Search the official Swiss Commercial Register (ZefixREST) and enrich companies with CHE-UID, canton, legal form, full address, purpose, audit firms, and SHAB history.
- **TED Europa Public Procurement Tenders** (`data.swiss_data_tools_ted_europa_tenders.get`): Search active European & DACH public procurement tenders via official TED Europa API v3 with buyer emails, CPV codes, deadlines, and estimated contract values.
- **openFDA Recalls Monitor** (`data.swiss_data_tools_openfda_recalls.get`): Search U.S. FDA Drug, Medical Device, and Food recall enforcement reports via official openFDA API.
- **EU Funding & Horizon Europe Grants** (`data.swiss_data_tools_eu_horizon_grants.get`): Search European Commission Funding & Tenders / Horizon Europe grant calls with EUR budgets, deadlines, and partner-search status.
