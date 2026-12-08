# Elora Grid

AI electrical drafting: create and edit 2D/3D drawings. Find equipment CAD, datasheets and manuals.

Hosted MCP server `https://mcp.eloragrid.ai/mcp`, listed in the official MCP registry as `ai.eloragrid/elora`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read Equipment Library capabilities** (`search.elora_get_cad_capabilities.get`): The anonymous API/MCP trial is 10 files and 512 MiB per UTC day per network block. Read the live equipment_documents policy: eligible standard CAD, datasheets and manuals share this allowance when the catalogue returns shared_anonymous_trial. Each hosted PDF counts as one file. Website downloads require email registration. A new email registration can use its first 5 files before confirming its email. Registered free delivery allows up to 60 files per personal 24-hour period from first admission and 1 GiB of hosted delivery per UTC day. All hosted links share a 10 GiB/UTC-day reservation ceili
- **Search equipment, datasheets and CAD** (`search.elora_search_cad.search`): Search the unified public Equipment Library across legacy CAD and new equipment pages. Find manufacturer equipment, datasheets, CAD files and manuals. Exact manufacturer/part matches first; clarify ambiguous configurations. Discovery only: after selecting the model, call get_cad_equipment as the default next step for details, all CAD files, datasheets/manuals and any published visual preview. The user need not request a preview. Do not use file-listing tools to decide whether a visual preview exists. Anonymous trials cover 50 distinct part numbers per UTC day. Connect for 1,000 distinct matche
