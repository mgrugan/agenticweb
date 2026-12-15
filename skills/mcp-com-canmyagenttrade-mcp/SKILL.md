# Can My Agent Trade?

Check if AI agents like Claude or Cursor can trade on a broker, exchange or prediction market.

Hosted MCP server `https://canmyagenttrade.com/mcp`, listed in the official MCP registry as `com.canmyagenttrade/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find platforms** (`tools.mcp_find_platforms.search`): Rank brokers, exchanges, wallets and prediction markets by how deeply an AI agent can use them. Filter by country, agent client, market, minimum level and whether orders can be placed.
- **List agent clients** (`tools.mcp_list_agents.get`): Agent clients with remote/local MCP support, open-source status and the number of platforms whose official docs name them.
- **List countries** (`tools.mcp_list_countries.get`): The 45 countries on the site with counts of confirmed, unknown and unavailable platforms.
