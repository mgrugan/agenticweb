# BaseEdge Labs Catalog

Browse BaseEdge Labs trading strategies for TradingView and get free presets. No account needed.

Hosted MCP server `https://baseedgelabs.ai/mcp`, listed in the official MCP registry as `ai.baseedgelabs/catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List strategies** (`shopping.catalog_list_strategies.get`): Lists every BaseEdge Labs trading strategy for TradingView: its strategy_id, name, page on baseedgelabs.ai, whether it is free or paid, how many presets it has and, when signed in, whether this account holds a license for it. The response is small: one short row per strategy, no presets. It is the starting point for what exists; list_presets returns the presets themselves. Takes no inputs. Read-only.
- **List presets** (`shopping.catalog_list_presets.get`): Finds presets: saved settings of a strategy for one instrument and chart timeframe. Each result has its preset_id, strategy, instrument, timeframe, a plain summary and, where published, its results: hypothetical TradingView Strategy Tester backtests by window, each with the link to its trade list (every trade behind the figures). It is the tool for finding and comparing presets; every filter is optional and filters combine, and with none it returns every preset available. Results are summaries without input values: get_preset returns one preset's every input, export_preset its files. Covers th
