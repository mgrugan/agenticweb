# ArcFlashMap

Read-only IEEE 1584-2018 arc flash, NFPA 70E-2027 shock, PPE, glove and fault current tools.

Hosted MCP server `https://arcflashmap.com/api/mcp`, listed in the official MCP registry as `com.arcflashmap/arc-flash-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up rubber glove class, retest date and arc-rated PPE** (`tools.arc_flash_tools_lookup_voltage_rated_glove_a.search`): Returns the lowest rubber insulating glove class for an AC or DC voltage, with label color and proof test voltages. With an incident energy it adds the clothing, head and hand protection of NFPA 70E-2027 Table 130.5(G) and checks a garment rating (the lower of ATPV and EBT). With a test date and a date to check against it adds the OSHA retest date. The server never uses its own clock.
