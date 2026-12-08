# Name.ai MCP Server

Domain availability search, WHOIS lookup, TLD pricing and registry rules from name.ai. Read-only.

Hosted MCP server `https://mcp.name.ai/mcp`, listed in the official MCP registry as `ai.name/nameai-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search premium domains for sale** (`search.nameai_mcp_search_premium_domains.search`): Search premium domain names for sale on name.ai (domain marketplace): find a domain to buy for a startup, product or brand, with buy-now prices (USD) and a link to each listing, where the purchase happens. Use when the user wants a name for a startup, product or brand, or wants to browse domains to buy, optionally within a budget. `keyword` matches text inside the domain name, so pass ONE short word ("legal", "pay", "health"), not a sentence. For a business idea, call this several times with different related words, or leave keyword empty to browse the newest premium names. To check whether on
