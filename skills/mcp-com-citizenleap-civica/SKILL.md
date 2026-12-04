# Civica citizenship test prep

Read-only citizenship test facts, official sources and sample questions for 8 countries.

Hosted MCP server `https://api.citizenleap.com/mcp`, listed in the official MCP registry as `com.citizenleap/civica`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_tracks** (`tools.civica_list_tracks.get`): List every country Civica covers (currently 8), each with its test name, status (in_force, or preview_not_in_force for tests that are announced but not yet live), key facts and official source. Use this first when the country is not yet known or you need to check whether a country is supported. Takes no arguments. For depth on one country use get_track_info instead.
