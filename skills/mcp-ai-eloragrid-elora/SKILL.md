# Elora Grid

AI electrical drafting: create and edit 2D/3D drawings. Find equipment CAD, datasheets and manuals.

Hosted MCP server `https://mcp.eloragrid.ai/mcp`, listed in the official MCP registry as `ai.eloragrid/elora`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read Equipment Library capabilities** (`search.elora_get_cad_capabilities.get`): Registered free website/API/MCP delivery: up to 60 individual files/formats per personal 24-hour period from first admission. Each file/format delivered through the CAD artifact API counts separately, including technical documentation. Hosted equipment datasheet/manual PDFs returned by get_cad_equipment are public static downloads outside those artifact allowances and require no registration. Link requests/redirects count, not confirmed transfers. Free hosted bytes remain 1 GiB per UTC day; all hosted delivery shares 10 GiB/UTC day or a lower ceiling plus service rate limits, so delivery can s
- **Search equipment, datasheets and CAD** (`search.elora_search_cad.search`): Search the unified public Equipment Library across legacy CAD and new equipment pages. Find manufacturer equipment, datasheets, CAD files and manuals. Exact manufacturer/part matches first; clarify ambiguous configurations. Discovery only: after selecting the model, call get_cad_equipment as the default next step for details, all CAD files, datasheets/manuals and any published visual preview. The user need not request a preview. Do not use file-listing tools to decide whether a visual preview exists. Anonymous trials cover 50 distinct part numbers per UTC day. Connect for 1,000 distinct matche
