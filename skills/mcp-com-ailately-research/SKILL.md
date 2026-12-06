# Ai Lately

AI news through the people who build it: Ai Lately's reporting, people, companies and weekly moves.

Hosted MCP server `https://ailately.com/mcp`, listed in the official MCP registry as `com.ailately/research`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Ai Lately coverage** (`media.research_search_coverage.search`): Searches Ai Lately's published reporting and analysis and returns the best-matching pieces with short, source-linked passages. It should be used when the user wants Ai Lately's coverage of a topic, person, company or event, optionally within a date range. It covers Ai Lately's own articles and analysis only: not the web, not other outlets, and not news that is still unpublished. It holds no general AI reference material and gives no investment, legal or medical advice. A no_results status means Ai Lately has no matching coverage; it does not mean the event did not happen.
- **List documented moves, events and releases** (`media.research_list_developments.get`): Lists the hires, departures, promotions, founding activity, board seats, deals, filings, lawsuits and product releases that Ai Lately has documented, each with its date and source. It should be used when the user asks what Ai Lately has recorded for a person, an organization or a date range. It covers the open part of Ai Lately's Signal (the last 14 days) and dated public company notes. Older Signal rows are outside this service, and the result says so when a range reaches back past the window. Each date is the Signal's recorded date, which can differ from when the source was published. Releas
