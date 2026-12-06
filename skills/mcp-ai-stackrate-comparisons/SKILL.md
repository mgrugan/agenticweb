# Stackrate: Office of the CFO software comparisons

How Office of the CFO software really works: cited findings on AP, ERP, procurement and more.

Hosted MCP server `https://stackrate.ai/mcp`, listed in the official MCP registry as `ai.stackrate/comparisons`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Stackrate comparisons** (`tools.comparisons_search.search`): Search published Stackrate comparisons by vendor names, capability, or category (e.g. "stampli vs tipalti", "three-way matching", "netsuite integration"). Returns up to 10 results with canonical URLs.
- **List covered vendors** (`tools.comparisons_list_vendors.get`): List every vendor Stackrate covers with id, name, categories and profile URL. Use it to resolve a product name to an id.
