# Fairmark Audit

Fairmark Audit scan results and audit certificates, with evidence and dates.

Hosted MCP server `https://api.fairmarkaudit.com/mcp`, listed in the official MCP registry as `com.fairmarkaudit/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List verified businesses** (`tools.mcp_list_verified.get`): List the businesses currently verified on this site, with the state of their verification. Each result carries the url of its page.
