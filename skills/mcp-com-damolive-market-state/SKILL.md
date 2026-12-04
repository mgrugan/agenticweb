# DAMO Market State

Crypto market state, 44 assets: 4 states x 10 timeframes. Recorded, never recomputed, verifiable.

Hosted MCP server `https://api.damolive.com/mcp`, listed in the official MCP registry as `com.damolive/market-state`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List DAMO symbols** (`finance.market_state_list_symbols.get`): Use to check whether DAMO covers an asset and which symbol name to use. Symbols covered by DAMO, with available layers and any timeframe not yet available.
- **DAMO state definitions** (`finance.market_state_get_state_definitions.get`): Use when the user asks what DAMO's states, codes or layers mean. The 4 permanent DAMO states and codes, timeframe order, the verified/live layers and what DAMO outputs (state data only).
