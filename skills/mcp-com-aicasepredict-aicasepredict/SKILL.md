# AICasePredict

Search a large legal database of 325M+ US court records: cases, attorneys, judges and courts.

Hosted MCP server `https://aicasepredict.com/mcp`, listed in the official MCP registry as `com.aicasepredict/aicasepredict`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search court records** (`search.aicasepredict_search.search`): Search US court cases, attorneys and judges by name, case name or case number. Cases come from the latest 5 filing years unless year is set. Returns IDs for get_case, get_attorney and get_judge, and a report_url for each hit.
