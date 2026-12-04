# Assay Systems procurement register

Public procurement register, 75 countries: suppliers, buyers, contracts, single-bid awards

Hosted MCP server `https://assay-systems.com/mcp`, listed in the official MCP registry as `com.assay-systems/register`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Countries in the register** (`tools.register_assay_countries.get`): Countries covered by the Assay Systems procurement register, with the number of suppliers indexed in each.
- **Search suppliers** (`tools.register_assay_search.search`): Search the register for a supplier (firm) by name or line of business. Returns names, countries, ids and endpoints.
- **Register freshness** (`tools.register_assay_status.get`): When each source of the register was last read and built.
