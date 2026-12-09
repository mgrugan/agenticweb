# OSH Cut

Check custom metal part files and price them at every lead time. No account or API key needed.

Hosted MCP server `https://app.oshcut.com/api/mcp`, listed in the official MCP registry as `com.oshcut/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_capabilities** (`shopping.mcp_get_capabilities.get`): Summary of what OSH Cut makes: processes, finishing options, accepted CAD file types, material families, and size limits.
- **get_tube_design_schema** (`shopping.mcp_get_tube_design_schema.get`): (Beta) Returns the JSON Schema of a tube assembly design, in full or in the shorter form agents may write (see the guide's "Shorthand" section).
- **get_tube_designer_guide** (`shopping.mcp_get_tube_designer_guide.get`): (Beta) Reads the Tube Assembly Designer guide: how to describe a welded tube assembly (tubes, joints, copes, flanges, tabs, splices, components) as a design for OSH Cut to cut and bend. Read it before writing a design. Without a section, returns the introduction and the list of section titles.
- **list_hardware** (`shopping.mcp_list_hardware.get`): Lists the PEM self-clinching hardware (nuts, studs, standoffs) that can be pressed into sheet parts, with the sheet thickness range, hole size, and edge distance each needs. Dimensions are in inches. Pass a material_sheet_id to list only the hardware that can be installed in that sheet.
- **list_materials** (`shopping.mcp_list_materials.get`): Lists every sheet and tube material, with thickness, size limits, and the processes (bending, tapping, countersinking, finishing) each one allows. Dimensions are in inches. `materialSheets[].id` is a material_sheet_id and `materialTubes[].id` a material_tube_id; `material_id` joins either to its entry in `materialTypes`.
- **list_powder_colors** (`shopping.mcp_list_powder_colors.get`): Lists the powder coat colors, with finish, texture, and hex color. Only `enabled` colors can be ordered.
