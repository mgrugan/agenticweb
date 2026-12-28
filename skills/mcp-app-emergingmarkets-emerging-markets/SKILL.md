# Emerging Markets

Emerging and frontier markets: macro, policy rates, central-bank calendar, ETFs, research.

Hosted MCP server `https://api.emergingmarkets.app/api/mcp`, listed in the official MCP registry as `app.emergingmarkets/emerging-markets`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List countries** (`finance.emerging_markets_list_countries.get`): Every emerging and frontier market we cover: macro (World Bank, with data year), policy rate (BIS / central bank, with as-of), market access and the desk house view. Each item has the page URL to cite.
- **Policy rates** (`finance.emerging_markets_get_policy_rates.get`): Central-bank policy rates with direction (cutting/holding/hiking), last change and the next scheduled decision. Optionally one country by ISO 3166 alpha-2 code.
- **Central-bank calendar** (`finance.emerging_markets_get_central_bank_calendar.get`): Upcoming rate decisions for the ten central banks we cover (incl. the PBOC monthly LPR fixing), soonest first: date, days away, bank, country, the rate going in with its direction (cutting/holding/hiking) and last change, the bank's own calendar link and our country page URL to cite. One call answers "what is next and which way is it leaning".
- **List EM ETFs** (`finance.emerging_markets_list_etfs.get`): The emerging-market ETFs we track: issuer, fees, benchmark, country exposure (reference-only flagged), UCITS status and the desk house view. No prices.
- **Search research** (`finance.emerging_markets_search_research.search`): Published briefings, guides and learn articles: title, standfirst, date and URL (full text is on the site). Optional type, title keyword filter and language.
- **Site context for agents** (`finance.emerging_markets_get_agent_context.get`): One document describing this site for an AI agent: dataset freshness (as-of dates), citation policy, every country and ETF with its URL, upcoming central-bank decisions and the latest research.
