# Forex tools by FXVPS.ai

Free forex tools: broker server locations, lot size, MT4/MT5 VPS sizing, session times. No sign-in.

Hosted MCP server `https://fxvps.ai/mcp/tools`, listed in the official MCP registry as `ai.fxvps/forex-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate RAM and CPU for MetaTrader terminals** (`tools.forex_tools_estimate_vps_size.get`): Use this when the user asks how much RAM, CPU or disk a VPS needs to run a number of MT4/MT5 terminals with expert advisors. Returns a resource estimate for any provider.
- **Show open forex sessions and next opening times** (`tools.forex_tools_get_forex_sessions.get`): Use this when the user asks which forex sessions (Sydney, Tokyo, London, New York) are open now or at a given time, when the next one opens, or whether the market is closed for the weekend. Handles daylight saving time. Public holidays are not included.
