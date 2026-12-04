# nichedb

Real-time public data (nichedb.dev)

Hosted MCP server `https://nichedb.dev/mcp`, listed in the official MCP registry as `com.profullstack/nichedb`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Database Stats** (`data.nichedb_stats.get`): What this deployment holds: collections, sources, items, items added today, feeds.
- **List Collections** (`data.nichedb_list_collections.get`): The collections (niches) with their source, feed and item counts.
- **List Adapters** (`data.nichedb_list_adapters.get`): Every adapter this deployment can run, with the config fields each takes. Use before add_source.
- **List Enrichers** (`data.nichedb_list_enrichers.get`): Every enricher (YouTube videos, Wikipedia, repo stats, downloads, company profiles, TL;DRs) and which collections turn it on by default. Items carry their results under `enrichment`.
- **List Sources** (`data.nichedb_list_sources.get`): Sources with status, last run and item counts. Optionally one collection.
- **List Feeds** (`data.nichedb_list_feeds.get`): Public feeds, most followed first. Optionally one collection.
