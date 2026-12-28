# Clear855

Read-only NFPA 855, UL 9540A, NFPA 68/69, IFC 1207 & PAS 63100 BESS fire-safety screening tools.

Hosted MCP server `https://clear855.com/api/mcp`, listed in the official MCP registry as `com.clear855/clear855`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List battery models** (`tools.clear855_list_bess_equipment.get`): Lists the battery energy storage models in the Clear855 library with energy, size and chemistry. Use it first to find the slug that the other tools need. Values are representative screening inputs, not manufacturer test results.
- **Get one battery model** (`tools.clear855_get_bess_equipment_spec.get`): Returns the full screening profile of one battery model: size, energy, off-gas, burning velocity, heat release, heat-flux distances, 25% LFL exhaust and how many units fit the residential energy caps.
- **Check a home battery row** (`tools.clear855_calculate_residential_ess_la.get`): Checks home batteries against the energy caps (20 kWh per unit, 40 kWh in a utility room, 80 kWh in a garage or outdoors) and calculates the straight wall length they need, with the default 36 in (0.914 m) gap and with the reduced gap from a UL 9540A report. A report only shortens the gap between units, never the door and window setback.
