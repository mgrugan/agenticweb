# Elora Grid – Electrical Equipment & Design

Find electrical equipment, CAD files, datasheets and manuals. Create and edit 2D/3D drawings.

Hosted MCP server `https://mcp.eloragrid.ai/mcp`, listed in the official MCP registry as `ai.eloragrid/elora-electrical-equipment-design`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read Equipment Library capabilities** (`search.elora_electrical_equ_get_cad_capabilities.get`): Read the live Equipment Library download policy, limits and published formats. Searching and reading equipment and document metadata need no login. Downloading any CAD file, datasheet or manual needs a registered email: a free agent key (create_agent_key with the user's permission, or POST /api/cad/v1/agent-keys, then send the key in Authorization), or Elora sign-in with get_account_cad_download. There is no unregistered download allowance. Website downloads require email registration. Each hosted PDF counts as one file. A new email registration can use its first 5 files before confirming its 
