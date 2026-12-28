# DuctlessSizer MCP Server

Calculate exact ACCA Manual J mini-split BTU capacity, cold-climate hyper-heat floor, and 5-year.

Hosted MCP server `https://ductlesssizer.com/mcp`, listed in the official MCP registry as `com.ductlesssizer/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **compare_minisplit_models** (`tools.mcp_compare_minisplit_models.get`): Compare verified 2026 ductless mini-split heat pump specifications (BTU, SEER2, HSPF2, min heating temp °F, voltage, DIY vs pro-vac install, indoor dBA) from the canonical 10-model DuctlessSizer catalog.
- **DuctlessSizer Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for DuctlessSizer (ductlesssizer.com). Read-only.
