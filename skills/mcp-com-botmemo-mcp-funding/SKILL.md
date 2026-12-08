# Bot Memo

AI startup funding rounds since 2023: verified, deduplicated, AI-classified. Read-only.

Hosted MCP server `https://mcp.botmemo.com/mcp`, listed in the official MCP registry as `com.botmemo.mcp/funding`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search recent AI funding rounds** (`tools.funding_search_ai_funding_rounds.search`): Lists AI startup funding rounds from the last 12 months of data. Filters: text in the company name or technology keywords, sector, technology, stage, country, city, investor, amount range and dates. Areas such as robotics or AI agents are technologies, not sectors: use the technology filter for them. Use it to find recent rounds that match given criteria.
- **Find active AI investors** (`tools.funding_find_active_ai_investors.search`): Lists the 15 investors that participated in the most AI funding rounds for a sector, technology, stage or country, over the last 12 months or a given year. Before the last 12 months, figures are available by year or quarter with one filter at a time. Areas such as robotics or AI agents are technologies, not sectors: use the technology filter for them. Use it to see who is investing in an area.
- **Find comparable AI funding rounds** (`tools.funding_find_comparable_ai_funding_r.search`): For a sector and stage, returns the number of rounds and the 25th percentile, median and 75th percentile round size over the last 12 months, with up to 10 similar rounds. An optional technology or country narrows it. Areas such as robotics or AI agents are technologies, not sectors: use the technology filter for them. Use it to benchmark a round size.
- **Get an AI funding market summary** (`tools.funding_get_ai_funding_market_summar.get`): Summarises AI startup funding for a sector, technology, stage or country over the last 12 months, a year, a quarter or a month: number of rounds, total disclosed amount, median and quartiles, the trend by quarter, and the largest rounds for periods inside the last 12 months. Data starts in 2023. Before the last 12 months, figures are available by year or quarter with one filter at a time. Areas such as robotics or AI agents are technologies, not sectors: use the technology filter for them. Use it for market size and trend questions.
- **List Bot Memo reports** (`tools.funding_list_bot_memo_reports.get`): Lists Bot Memo's published AI funding reports on a topic, with links.
