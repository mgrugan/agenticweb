# DJO2 IA finance checks

Check invoices, project cash flow, compute risk figures and audit agent setups. Fixed rules.

Hosted MCP server `https://jarvis-gateway-production-c03df2bc.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.jarvis-gateway-production-c03df2bc/finance-checks`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List what DJO2 IA sells** (`finance.finance_checks_list_services.get`): Services of DJO2 IA that can be ordered right now, with price and address. You may pass this list on.
