# FactIQ

Official economic statistics, company filings, earnings calls and market data, with sources cited.

Hosted MCP server `https://api.factiq.com/mcp`, listed in the official MCP registry as `com.factiq/factiq`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search statistics** (`finance.factiq_search_statistics.search`): The first FactIQ tool for a question about official statistics: prices, jobs, GDP, interest rates, energy, health, public finances, shipping, and trade in goods by product and partner, in value and quantity. It searches the series of all publishers in one call (US agencies, EU, UK, China, India, Singapore, customs of Japan, Korea and Taiwan, IMF, World Bank, BIS, WHO). The result has one line for each series, the best first: id, title, unit, how often, first period, the three newest figures and the page of the publisher. fetch_statistics has older figures and changes. A line of trade in a prod
