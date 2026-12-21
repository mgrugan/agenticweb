# HVACSizeByZip MCP Server

Calculate ACCA Manual J HVAC tonnage, BTU/hr, CFM airflow, and itemized 2026 replacement costs by.

Hosted MCP server `https://hvacsizebyzip.com/mcp`, listed in the official MCP registry as `com.hvacsizebyzip/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lookup_iecc_climate_zone** (`tools.mcp_lookup_iecc_climate_zone.search`): Look up the IECC 2024 climate zone, cooling/heating design temperatures, DOE SEER2 regional minimum, and labor index for a 5-digit US ZIP code or state name.
- **compare_hvac_systems** (`tools.mcp_compare_hvac_systems.get`): Compare 2026 residential HVAC system types (Cold-Climate Heat Pump, Central AC + Gas Furnace, Ductless Mini-Split, Packaged Rooftop) by IRA 25C tax credit, lifespan, and best-fit use cases.
- **HVACSizeByZip Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for HVACSizeByZip (hvacsizebyzip.com). Read-only.
