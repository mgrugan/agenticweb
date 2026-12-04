# Point Topic — UK Broadband Market Reference

Point Topic public MCP: UK broadband market reference data — ISPs, networks, links and standards.

Hosted MCP server `https://mcp.point-topic.com/public`, listed in the official MCP registry as `com.point-topic/point-topic-mcp-public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Query Public Ontology Data** (`data.point_topic_mcp_publ_database_tools_execute_query.search`): Query Point Topic's public broadband ontology (ClickHouse) — read-only. Exposes the public reference tables (the visitor view): the entity graph of ISPs, network operators, networks, links, link standards and their relationships. Discover tables with SHOW TABLES FROM ontology; inspect columns with DESCRIBE TABLE <name>. Licensed measurement data (footprints, premises, speeds, tariffs, forecasts, take-up, subscribers) is not queryable here and requires a Point Topic licence — denied queries return contact details. Only SELECT/WITH/SHOW/DESCRIBE/EXPLAIN allowed; returns CSV (large results are tr
