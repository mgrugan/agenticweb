# Etlworks Advisor

Plan data integrations with Etlworks: routes, connectors, CDC readiness. No account needed.

Hosted MCP server `https://app.etlworks.com/advisor/mcp`, listed in the official MCP registry as `com.etlworks/advisor`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Etlworks connectors** (`data.advisor_search_connectors.search`): Find Etlworks connectors, listeners and data formats by system or format name, for example 'NetSuite', 'SFTP', 'Kafka', 'HL7', 'X12' or 'Parquet'. Tells whether the system is supported, whether it is a premium connector, and whether flows can read from it or write to it. Use find_integration for a source-to-destination question.
- **Estimate CDC log retention and catch-up time** (`data.advisor_estimate_cdc_capacity.get`): Estimate, with plain arithmetic, how much change data a CDC source database must retain in its log (binlog, WAL, redo or journal) through an outage, how long the pipeline needs to catch up afterwards, and the minimum log retention. Shows the formulas and inputs. Example: changes_per_second 500, average_row_bytes 1000, outage_hours 8, apply_rate_per_second 2000.
- **Recommend how Etlworks reaches your data** (`data.advisor_recommend_connectivity.get`): Recommend where Etlworks runs (the shared Etlworks Cloud, a dedicated instance hosted by Etlworks, or self-hosted) and how it reaches the data (direct connection, an Integration Agent inside the network, an SSH tunnel, or an allow-listed IP), with the network rules and limits of each. For systems on premises, behind a firewall, in air-gapped networks, or with data-residency or HIPAA requirements. Example: source_location 'behind_firewall', network 'outbound_only'.
- **Search Etlworks documentation** (`data.advisor_search_docs.search`): Search the Etlworks Help Center articles, the templates packaged with Etlworks and the Etlworks CLI commands. Returns titles, links, short excerpts and ids; get_doc returns the full text of one. Example: query 'incremental load with high watermark', type 'article'.
- **About Etlworks Advisor** (`data.advisor_get_advisor_info.get`): Describes what Etlworks Advisor covers, where its answers come from, and the answer format. Use when the user asks what the Advisor can do.
