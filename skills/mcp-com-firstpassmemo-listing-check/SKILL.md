# FirstPass Memo listing check

Red-flag check for business-for-sale listings: payback, asking multiple, flags, seller questions.

Hosted MCP server `https://firstpassmemo.com/mcp`, listed in the official MCP registry as `com.firstpassmemo/listing-check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the 33 FirstPass red-flag rules** (`tools.listing_check_list_rules.get`): Returns the 33 published rules the checker uses (code, title, group, severity, when it fires, explainer URL).
