# AIStrategyMiner

Design trading strategies with your AI and open them in a visual no-code Strategy Builder.

Hosted MCP server `https://aistrategyminer.com/mcp`, listed in the official MCP registry as `com.aistrategyminer/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List node types** (`developer.mcp_list_node_vocabulary.get`): Node types the Strategy Builder supports (indicators, conditions, orders, filters, exits...) with their parameters, defaults and port counts. Pass category to shorten the list.
- **List strategy templates** (`developer.mcp_list_templates.get`): Ready-made Strategy Builder strategies (id, name, description). Open one with get_template to see a complete, valid flow.
- **Open the Strategy Miner with conditions** (`developer.mcp_open_strategy_miner.get`): Returns an aistrategyminer.com link that opens the Strategy Miner (generator) with the given conditions already filled in: symbol, timeframe, direction, period, trial limit, minimum trades, seed, entry families, and optional realistic account and cost settings (spread_pips, commission, swap_long, swap_short, swap_unit, triple_swap_day, rollover_hour, session_start, session_end, min_stop_pips, sl_slippage_pips, gap_fill, friday_close_hour) and optional advanced settings (parts_only, parts_more, parts_less, period_min, period_max, period_step, conds_min, conds_max, allow_and, allow_or, allow_not
