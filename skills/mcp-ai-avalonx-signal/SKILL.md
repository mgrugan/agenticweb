# AvalonX Signal

Is this CVE exploited? CISA KEV status, ransomware use, EPSS scores and CWE context, with sources.

Hosted MCP server `https://www.avalonx.ai/mcp`, listed in the official MCP registry as `ai.avalonx/signal`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recently exploited vulnerabilities** (`tools.signal_latest_exploited.get`): List vulnerabilities CISA added to its Known Exploited Vulnerabilities (KEV) catalog in the last N days, newest first, with EPSS scores and links to AvalonX Signal pages.
- **Vulnerabilities used by ransomware** (`tools.signal_ransomware_exploited.get`): List vulnerabilities CISA marks as known to be used in ransomware campaigns (KEV catalog), newest first, optionally for one vendor, with counts and the AvalonX Signal page.
