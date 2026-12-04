# EPR Filing HQ: packaging EPR lookup

Read-only US packaging EPR lookup: CAA states, deadlines and estimated fees, with sources.

Hosted MCP server `https://mcp.eprfilinghq.com/mcp`, listed in the official MCP registry as `com.eprfilinghq/epr-lookup`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List packaging EPR states** (`search.epr_lookup_list_states.get`): List the US states covered (CA, OR, CO, WA, MN, MD, plus ME monitored), with program status, law, agency and fee-schedule status.
- **Get packaging EPR deadlines** (`search.epr_lookup_get_deadlines.get`): Dated report, fee, registration and program milestones, each with a source and a confidence label (confirmed, expected, secondary, approximate).
- **How to request a free EPR Check** (`search.epr_lookup_request_epr_check_info.get`): Returns how to request a free written EPR Check from EPR Filing HQ (form URL, email, what to send). Informational only: this tool does not submit, send or store anything.
