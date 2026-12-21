# Trunkwatch

FCC Robocall Mitigation Database file: is a filing in it, on what date? Private, not the FCC.

Hosted MCP server `https://trunkwatch.feraldaemon.com/mcp`, listed in the official MCP registry as `com.feraldaemon/trunkwatch`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Nightly counts** (`tools.trunkwatch_nightly_changes.get`): How many filings were newly listed, no longer in the file, changed or back in the file on each of the last nights, with the date of each file and of the file it was compared with. Counts and dates only; no filing is named. A night whose download did not succeed is listed as such, so a missing night is not read as a night without changes.
