# NowFound

Search 800,000 product launches by the job they do, and add a product to the free directory.

Hosted MCP server `https://nowfound.app/mcp`, listed in the official MCP registry as `app.nowfound/nowfound`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search product launches** (`shopping.nowfound_search_products.search`): Find products that do a job, from every launch NowFound has indexed. Describe the job in plain words, for example "invoice tool for freelancers". Returns up to 20 products as Markdown: name, what it does, launch date, votes, price where checked, and its NowFound page to cite. Set mcp_only to search only MCP servers and tools built around them, for example "read and write Figma files". Part of the NowFound API, documented at https://nowfound.app/agents and https://nowfound.app/openapi.json.
