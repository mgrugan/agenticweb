# GridPass

Grid headroom by substation with operator cell sources, and data-centre flexible connection design.

Hosted MCP server `https://gridpass.co/api/mcp`, listed in the official MCP registry as `co.gridpass/gridpass`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Screen a flexible grid connection** (`data.gridpass_evaluate_flexibility.get`): Anonymous numerical screening of a proposed grid import limit. Returns power gap, resource allocation, recovery and variable costs; not a certification.
- **List GridPass site templates** (`data.gridpass_list_site_templates.get`): GridPass portfolio templates (data centre on a flexible connection, with solar, wind, gas generators, battery sizing, GPU control vs battery, hybrid campus; factory energy coming next), each with an example prompt, plus the scenario schema and the 3D viewer contract.
- **Grid evidence coverage** (`data.gridpass_grid_get_coverage.get`): What is actually imported (with counts), what is only a known publication route (registry_only) and what is not imported, by country, operator or direction. view=summary gives distinct assets per country and asset type. Empty coverage is a valid answer.
