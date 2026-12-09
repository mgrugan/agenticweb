# Prooflane

A US trucking company's FMCSA record by USDOT number, read against brokers' published carrier rules.

Hosted MCP server `https://getprooflane.com/mcp`, listed in the official MCP registry as `com.getprooflane/record`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Prooflane's prices** (`tools.record_list_prices.get`): Lists what Prooflane sells now and what each costs, from its live price list: the free Record and each paid fix on sale, with its price, when it is paid, its refund rule, who decides the outcome and its free do-it-yourself route. Amounts are in US cents. Paid fixes are not offered to carriers whose federal-file address is in AZ or NV, except Audit Ready in AZ and NV, sold there as a list of what is found and not found in the owner's papers, with no fix steps.
