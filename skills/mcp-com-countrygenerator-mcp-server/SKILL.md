# Country Generator

Look up any country's capital, population and borders, or play geography quizzes with your AI.

Hosted MCP server `https://countrygenerator.com/mcp`, listed in the official MCP registry as `com.countrygenerator/mcp-server`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Random country** (`tools.mcp_server_random_country.get`): Pick a random country, optionally from one continent, with its capital, flag, region, population and languages.
- **Search countries** (`tools.mcp_server_search_countries.search`): List countries by part of a name or capital, by continent, or landlocked only. Returns names, codes and capitals; call get_country for the full facts.
