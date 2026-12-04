# Optionscanner

Free options calculators and the Optionscanner Learn library for any AI assistant. No account.

Hosted MCP server `https://optionscanner.ai/mcp`, listed in the official MCP registry as `ai.optionscanner/optionscanner`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the standard options strategies** (`tools.optionscanner_list_strategies.get`): The eleven standard structures the calculator knows (long call and put, covered call, cash-secured put, the four vertical spreads, iron condor, straddle, strangle), each built on an example stock price with its legs, maximum profit and loss, breakevens and chance of profit, with a link to open each one.
- **Search the Optionscanner Learn library** (`tools.optionscanner_learn_search.search`): Find the Learn article, glossary term, calculator or research page that answers an options question: strategies, the greeks, implied volatility, IV rank, probability of profit, rolling, assignment, the wheel, screening rules and more. Returns titles, summaries and links.
