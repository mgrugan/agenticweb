# AccidentReports.com

Find how to get a US car accident report by state, city, county or agency, with sourced crash data.

Hosted MCP server `https://accidentreports.com/mcp`, listed in the official MCP registry as `com.accidentreports/accident-reports`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get help with a report or claim** (`search.accident_reports_get_help_with_accident_repor.get`): Use when a person needs help getting their accident report or wants to talk to someone about their crash or claim. Returns the AccidentReports.com phone line (415) 629-3438 and the request form link, with the required attorney-advertising disclaimer. To send their request from the chat instead, use submit_accident_report_request. Submits nothing and stores nothing.
- **California crashes reported right now** (`search.accident_reports_get_california_crashes_now.get`): Collisions and hit-and-runs the California Highway Patrol (CHP) has open right now, statewide or near one California city, newest or nearest first, with time, injuries, location and CHP area. Live from CHP's public incident feed (refreshed every 2 minutes). Covers freeways, state highways and unincorporated roads only.
