# iGaming Review Intelligence

Compare iGaming media coverage and find market data, regulatory news and original interviews.

Hosted MCP server `https://mcp.igamingreview.com/mcp`, listed in the official MCP registry as `com.igamingreview/intelligence`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Media trends** (`finance.intelligence_get_trends.get`): Rank topics and brands by article share or gains in percentage points. Omit topic to see available names. For a specific subject, include topic for counts and example sources. Coverage measures reporting volume.
- **Market indicators** (`finance.intelligence_get_market_data.get`): Read the latest figures displayed by iGaming Trends with reporting months, units and sources. Check periods and definitions before comparing markets.
- **Original interviews** (`finance.intelligence_search_interviews.search`): Search interview titles and summaries within the latest 50 original publications. Returns dates, bylines and original links.
- **Original journalism** (`finance.intelligence_search_articles.search`): Search the latest 50 original iGaming Review articles, analyses and interviews by title, summary, category or author. Excludes automated news.
- **Regulatory news** (`finance.intelligence_get_regulatory_news.get`): Find recent automated news summaries from the Regulation archive and, separately, original regulatory journalism. Check source documents before relying on legal details.
- **Research briefing** (`finance.intelligence_get_briefing.get`): Collect rising media topics for the latest complete panel period, plus recent original journalism and automated regulatory headlines. Each source has its own dates. This is a live data digest, separate from the email newsletter.
