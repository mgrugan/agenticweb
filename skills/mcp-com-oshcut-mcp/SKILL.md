# OSH Cut

Check custom metal part files and price them at every lead time. No account or API key needed.

Hosted MCP server `https://app.oshcut.com/api/mcp`, listed in the official MCP registry as `com.oshcut/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_capabilities** (`shopping.mcp_get_capabilities.get`): Summary of what OSH Cut makes: processes, finishing options, accepted CAD file types, material families, and size limits.
- **list_hardware** (`shopping.mcp_list_hardware.get`): Lists the PEM self-clinching hardware (nuts, studs, standoffs) that can be pressed into sheet parts, with the sheet thickness range, hole size, and edge distance each needs. Dimensions are in inches. Pass a material_sheet_id to list only the hardware that can be installed in that sheet.
- **list_materials** (`shopping.mcp_list_materials.get`): Lists every sheet and tube material, with thickness, size limits, and the processes (bending, tapping, countersinking, finishing) each one allows. Dimensions are in inches. `materialSheets[].id` is a material_sheet_id and `materialTubes[].id` a material_tube_id; `material_id` joins either to its entry in `materialTypes`.
- **list_powder_colors** (`shopping.mcp_list_powder_colors.get`): Lists the powder coat colors, with finish, texture, and hex color. Only `enabled` colors can be ordered.
- **list_taps** (`shopping.mcp_list_taps.get`): Lists the threads OSH Cut can tap (inch and metric), for process_part's holeThread. Which ones suit a hole depends on its diameter and the sheet thickness; check_manufacturability or dfmChecks reports a thread that does not fit.
