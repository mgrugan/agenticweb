# EX7 Capital

Turn a trading idea into exact rules, backtest it with costs, score it 0-100. Never places orders.

Hosted MCP server `https://ex7capital.com/api/mcp`, listed in the official MCP registry as `com.ex7capital/trading-strategy-backtest`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **EX7 status** (`tools.trading_strategy_bac_ex7_status.get`): Says whether EX7 is up right now: the database and the Judge. Call it first when another tool fails, to tell an outage from a mistake in the request. No sign-in needed.
- **Search the EX7 docs** (`tools.trading_strategy_bac_ex7_docs_search.search`): Finds the EX7 docs, guides and research-library pages that answer a question, and returns their titles, links and one-line summaries. Use it before answering how something in EX7 works. No sign-in needed.
- **Strategy building blocks** (`tools.trading_strategy_bac_ex7_strategy_schema.get`): Returns what it takes to write a strategy graph by hand: the shape of the JSON, every building block (indicators, analysis, filters, orders) in one line with the parameters it starts from, how blocks connect, and one complete example. With block it explains the parameters of the ones you need. Read it before building or fixing a graph. No sign-in needed.
