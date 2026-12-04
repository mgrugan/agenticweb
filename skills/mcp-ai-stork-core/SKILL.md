# Stork: search, scrape and docs

Web search, page reading and library docs for agents. No key. Routed to the best measured server.

Hosted MCP server `https://mcp.stork.ai/core`, listed in the official MCP registry as `ai.stork/core`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the web** (`search.core_stork_search.search`): Search the web. Returns ranked results with titles, addresses and text snippets for a query. The search is run by a web search provider (Exa today), which is named in the reply's `via` field. Results are third-party content.
- **Find an MCP server** (`search.core_stork_find_server.search`): Find MCP servers for a task or product (for example: Stripe payments, browser automation). Returns matching servers from Stork's directory, each with how to connect, whether its endpoint answered Stork's last check, how many tokens its tool definitions take, and what Stork's own test calls saw.
