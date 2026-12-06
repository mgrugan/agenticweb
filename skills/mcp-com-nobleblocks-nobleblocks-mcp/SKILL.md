# com.nobleblocks/nobleblocks-mcp

Search 340M+ academic papers — citation graphs, semantic similarity, and AI literature reviews.

Hosted MCP server `https://mcp.nobleblocks.com/mcp`, listed in the official MCP registry as `com.nobleblocks/nobleblocks-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search papers** (`search.nobleblocks_mcp_search_papers.search`): Search the NobleBlocks index of scholarly papers by keyword relevance, with filters. Each result has title, authors, year, journal, DOI, citation count, an abstract excerpt, a NobleBlocks link and `best_link` (free full text when known, else the DOI/ARK). Use get_paper with a result's `id` for full metadata, or cite to cite it.
- **Search clinical trials** (`search.nobleblocks_mcp_search_trials.search`): Search clinical trial registrations (ClinicalTrials.gov or WHO ICTRP) held in the NobleBlocks index. Each result carries its registry id (`trial_id`, e.g. NCT01234567). Use get_paper with that id for the full record.
- **Search (citable results)** (`search.nobleblocks_mcp_search.search`): Search scholarly papers and return citable results as {results: [{id, title, url}]}. `url` is open access first. Pass an `id` to fetch for the full text record.
