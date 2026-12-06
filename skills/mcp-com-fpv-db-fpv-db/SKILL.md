# FPV-DB

Specs of FPV drone parts and every Betaflight/INAV CLI setting by release; checks a pasted diff

Hosted MCP server `https://fpv-db.com/mcp`, listed in the official MCP registry as `com.fpv-db/fpv-db`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a Betaflight or INAV diff** (`tools.fpv_db_fw_check_cli.get`): Checks a pasted `diff all` / `dump` against a release: every `set` line whose setting does not exist, was renamed or removed, or whose value is out of range or not in the value list, plus lines that only repeat the firmware default. The release of the paste is read from its `# Betaflight / ... X.Y.Z` or `# INAV/<target> X.Y.Z` header, which also picks the firmware when none is given. Other commands (aux, serial, resource) are counted, not checked.
- **Search FPV parts** (`tools.fpv_db_search_parts.search`): Finds published parts of one type by spec. `filters` maps a spec field to a number (equals, or any element of a list), a string (case-insensitive substring) or {min, max} (numeric range). `query` matches brand and model. An unknown field returns the type's field list. Example: type=motor, filters={"stator": "2207", "weight_g": {"max": 33}}.
