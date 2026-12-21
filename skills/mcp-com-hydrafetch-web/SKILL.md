# Hydrafetch

Clean web data for agents: any URL to Markdown or JSON, plus search, crawls and company brand data.

Hosted MCP server `https://api.hydrafetch.com/mcp`, listed in the official MCP registry as `com.hydrafetch/web`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search** (`search.web_search.search`): Search the web and return ranked results: title, url and snippet. Set scrapeResults to also fetch each result as markdown, at 1 extra credit per page.
