# A.U.G.U.R Foresight · Pump & LP

Every pump.fun curve trade since 09-11: tape, launches, forensics, devs, odds + Meteora DLMM pools.

Hosted MCP server `https://augur-trade.com/foresight/mcp/pump`, listed in the official MCP registry as `com.augur-trade/foresight-pump`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **pump.fun market pulse** (`tools.foresight_pump_pump_pulse.get`): Live pump.fun heartbeat: trades/min, launches, graduations, graduation rate, hottest tokens in the last 15 min. Computed from our own live recording of every pump.fun bonding-curve trade. Use it to decide whether the launch market is hot or dead before scanning individual tokens. When to use: For the market right now; for trends over days use pump_history. Price: free. Errors: returns isError with a message for invalid input or an upstream failure (not charged).
- **pump.fun history** (`tools.foresight_pump_pump_history.get`): pump.fun over time: launches, graduations, graduation rate, trades, SOL volume and unique wallets per day or hour since 2026-09-11 — with a compare window. The same tape as pump_pulse, sliced into UTC days or hours so an agent can compare the market over time instead of reading one snapshot. Pass compare_from/compare_to to get a second window and the per-period change (e.g. this week vs last week). Closed periods are precomputed from our own live recording of every bonding-curve trade; the open period is marked partial. Also reports the share of trades made by pump.fun's own mayhem agent, so i
