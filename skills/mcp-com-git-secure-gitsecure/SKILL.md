# GitSecure

Security reports for public GitHub repos: leaked secrets, flaws, vulnerabilities.

Hosted MCP server `https://git-secure.com/mcp`, listed in the official MCP registry as `com.git-secure/gitsecure`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List what GitSecure checks** (`developer.gitsecure_list_checks.get`): List what GitSecure checks when it scans a repo, in plain English, plus the notes on each check. Use this when someone asks what GitSecure looks for, what a scan covers, or what it cannot catch - before running a scan, or to explain a score. Takes no arguments. Returns a description of the four checks (leaked secrets, frameworks, dependency flaws, security posture) and the scan notes. It does not scan anything and returns no score.
