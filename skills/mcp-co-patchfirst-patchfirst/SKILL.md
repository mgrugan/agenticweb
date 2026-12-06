# Patchfirst

Exploited CVEs ranked by what to patch first, with CISA KEV, EPSS and ATT&CK evidence.

Hosted MCP server `https://patchfirst.co/mcp`, listed in the official MCP registry as `co.patchfirst/patchfirst`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List exploited CVEs** (`tools.patchfirst_list_exploited.get`): Top known-exploited CVEs (CISA KEV) ranked by Patchfirst priority, optionally filtered to known ransomware use, an ATT&CK tactic (e.g. "initial-access", "Privilege Escalation", "TA0004") or a technique id. Each result lists its techniques with provenance badges.
- **Newest CVEs** (`tools.patchfirst_list_feed.get`): Newest CVEs by published date, with KEV/EPSS/CVSS (source data) and priority. Complete for the last 30 days (every CVE published in that window is core tier); older dates list core-tier CVEs only. Filter by a since-date and minimum CVSS severity.
- **Search CVEs** (`tools.patchfirst_search.search`): Search every published CVE (all tiers) by CVE id (full or partial, e.g. "CVE-2024-3400", "2024-34"), vendor, product or title words (e.g. "fortinet fortios", "confluence", "sql injection"). Ranked by match quality, then priority.
