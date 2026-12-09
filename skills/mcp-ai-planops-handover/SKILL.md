# Health and Safety File

Free handover schedule: which documents each UK construction package owes at handover.

Hosted MCP server `https://mcp.planops.ai/handover/mcp`, listed in the official MCP registry as `ai.planops/handover`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List handover schedule options** (`tools.handover_list_handover_options.get`): List the work packages and answer options build_handover_schedule accepts: jurisdictions, work types, building control routes and the package codes. Call it first to pick the right package codes.
