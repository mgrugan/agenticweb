# The Enshitification Almanac

The Enshitification Almanac: scored company profiles, stages, incidents, and the method codebook.

Hosted MCP server `https://almanac-mcp.jzeichner.workers.dev/mcp`, listed in the official MCP registry as `app.classactionhero/almanac`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List scored companies in the Almanac** (`tools.almanac_list_companies.get`): List every scored company profile in The Enshitification Almanac by Class Action Hero: name, score (the Almanac's stored index_s value, served exactly as stored), enshitification stage (0 to 4), and band trend. Use for questions like 'which companies are in the Almanac' or 'what stage is each platform at'.
- **Search the Almanac codebook of methods** (`tools.almanac_search_methods.search`): Search or list the Enshitification Almanac codebook: the taxonomy of documented enshitification methods (40 methods in 8 families). Each result gives the method code, name, family, and what it documents (its definition). With no query, lists all methods. Example: {"query": "cancellation"}.
