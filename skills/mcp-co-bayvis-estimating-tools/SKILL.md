# Bayvis estimating tools

Free collision estimating tools: P-page answers, cut-line replies, refinish hours, labor rate, ADAS.

Hosted MCP server `https://bayvis.co/mcp`, listed in the official MCP registry as `co.bayvis/estimating-tools`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calibration check** (`tools.estimating_tools_calibration_check.get`): Says what an automaker states about ADAS calibration after one repair event (windshield, front camera, front bumper or grille, front radar, wheel alignment, structural repair or SRS deployment), with the source document and its date, from the tables in the Bayvis ADAS guides. A make and event outside those tables gets "not in our data" and a pointer to I-CAR's calibration search.
- **Search the estimating guides** (`tools.estimating_tools_search_guides.search`): Searches the Bayvis estimating guides by keyword, without AI: P-page inclusions, operations that are not included, DEG inquiries, OEM position statements, ADAS calibration, refinish formulas and labor rates. Returns the matching guide sections with their links and a short excerpt, to read or cite.
- **Start an estimate check** (`tools.estimating_tools_start_estimate_check.get`): Returns the link where a collision repair shop asks Bayvis to check one estimate for free, and what the form asks for. It submits nothing: give the person the link so they fill in the form themselves.
