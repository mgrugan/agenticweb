# Pearls Search

Search FDA openFDA drug-shortage snapshots locally, with as-of queries. Research only.

Hosted MCP server `https://pearls-search.glenride.com/mcp`, listed in the official MCP registry as `com.glenride/pearls-search`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Pearls shortage index** (`search.pearls_search_pearls_search.search`): Search the local Pearls-scale index of FDA openFDA drug-shortage presentations and events across versioned weekly snapshots (hybrid BM25 + TF-IDF). Returns ranked results with snippet, status, source, and snapshot date. Set as_of to search as of a past snapshot date. No match means not in this snapshot, never that a drug is available. Research context only, not medical advice.
- **Pearls index snapshot stats** (`search.pearls_search_pearls_snapshot_stats.get`): List indexed snapshots with document counts, build time, and total documents. Use to pick an as_of date or confirm freshness before searching.
