# EvacPrep

Free US preparedness data: ZIP threat scores, live hazards, daily report, checklist, FL flood aid.

Hosted MCP server `https://evacprep.com/mcp`, listed in the official MCP registry as `com.evacprep/evacprep`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's EvacPrep situation report** (`data.evacprep_get_latest_report.get`): The latest EvacPrep daily situation report for the US: title, date, short summary, main hazards, the official sources it used, and a link to the full report.
- **Household preparedness checklist** (`data.evacprep_get_checklist.get`): EvacPrep's household readiness checklist (the same items as evacprep.com/checklist), grouped by area, with the guide each item comes from and that guide's sources. Optionally filter to one area.
