# BTC DCA Engine

Historical dollar-cost-averaging simulator for Bitcoin and other assets.

Hosted MCP server `https://btcdcaengine.com/mcp`, listed in the official MCP registry as `com.btcdcaengine/btc-dca-engine`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List assets** (`tools.btc_dca_engine_list_assets.get`): Assets this endpoint can simulate, with the date each series starts and ends. Call before composing a plan so start dates fall inside coverage.
- **Data status** (`tools.btc_dca_engine_data_status.get`): The vintage of the loaded price data and how often it refreshes.
