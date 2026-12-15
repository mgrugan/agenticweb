# KnownTowns Civic MCP & Knowledge Graph

Read-only verified TownSpec v1 civic data, Civic Knowledge Graph, and grounded civic prompts.

Hosted MCP server `https://mcp.knowntowns.com/mcp`, listed in the official MCP registry as `com.knowntowns/civic-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_towns** (`data.civic_mcp_list_towns.get`): List all verified towns published in the KnownTowns National TownSpec v1 registry, with optional filtering by 2-letter state code or town archetype.
- **search_civic_entities** (`data.civic_mcp_search_civic_entities.search`): Search verified local civic entities (town halls, emergency hubs, parks & trails, museums, attractions, farmers markets, merchants) across one or all verified towns with primary-source provenance URLs.
- **query_civic_graph** (`data.civic_mcp_query_civic_graph.search`): Query the federated KnownTowns Civic Knowledge Graph across verified towns, entities, events, corridors, counties, and neighbor links. Supports filtering by keyword, node_type, and town_slug.
- **civic_graph_stats** (`data.civic_mcp_civic_graph_stats.get`): Return structural statistics for the federated KnownTowns Civic Knowledge Graph: node and edge totals by type/relation, connected components, highest-degree God Nodes, and sparse-bridge cross-town RSI opportunities.
