# BLS OEWS

BLS Occupational Employment and Wage Statistics market wages, bundled; no API key. 8 tools.

Hosted MCP server `https://bls-oews.1102tools.com/mcp`, listed in the official MCP registry as `com.1102tools/bls-oews-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Detect Latest Year** (`developer.bls_oews_mcp_detect_latest_year.get`): Report the OEWS data year this server answers from. OEWS releases annually in spring, and this server bundles the current release. Every tool defaults to that year. When BLS publishes a newer release, a new package version bundles it.
- **Check Bundled OEWS Data** (`developer.bls_oews_mcp_get_data_status.get`): Report which OEWS release this server answers from and where it came from. Returns the bundled data year and release, the BLS source files with their SHA-256 and publication dates, the retrieval date, and row counts. No API key is used or needed.
- **List Common Metros** (`developer.bls_oews_mcp_list_common_metros.get`): List common metro area MSA codes for wage lookups. Use these codes with get_wage_data(scope='metro', area_code=...). Pass the 5-digit MSA code (the tool auto-pads to 7 characters). For the full MSA list: https://www.bls.gov/oes/current/msa_def.htm
- **List Common SOC Codes** (`developer.bls_oews_mcp_list_common_soc_codes.get`): List common SOC code mappings for federal IT and professional services. Use these codes with get_wage_data() and other tools. SOC codes are 6 digits without a dash (e.g., '151252' not '15-1252'). For the full SOC list: https://www.bls.gov/oes/current/oes_stru.htm
