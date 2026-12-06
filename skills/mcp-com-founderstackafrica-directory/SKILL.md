# FounderStack Africa

African startup tools, funding programmes and company data, filterable by country and sector.

Hosted MCP server `https://founderstackafrica.com/mcp`, listed in the official MCP registry as `com.founderstackafrica/directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search African startup tools and funding** (`data.directory_search_tools.search`): Search tools, services and funding programmes for African founders. Filter by country, category, funding phase or free tier. Each result says which countries it works in, when to use it, when to skip it, and the local catch.
- **Search African startups** (`data.directory_search_startups.search`): Search African companies by sector, country, funding stage, founder or investor. Returns founders, disclosed funding, named investors and headquarters. Where a company has shut down or been acquired, the description says so.
- **List the directory's categories** (`data.directory_list_categories.get`): Every category with its slug, the phase it belongs to and how many entries it holds. Call this first when you need a valid 'category' value for search_tools, or to see what the directory covers before answering that it does not cover something.
