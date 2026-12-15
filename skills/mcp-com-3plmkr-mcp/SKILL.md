# 3PLMkr — 3PL Quote Normalizer, DIM 139 & Parcel Cost Auditor

Fulfillment cost math: 3PL quote normalizing, DIM weight, parcel surcharges, FBA vs 3PL, packaging.

Hosted MCP server `https://mcp.3plmkr.com/mcp`, listed in the official MCP registry as `com.3plmkr/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find 3PLs and shipping tools** (`tools.mcp_search_suppliers.search`): Search the neutral US fulfillment directory into suppliers and total_matched across regional and national 3PLs, cold-chain facilities, audited cGMP warehouses, and shipping tools. Do not use to rank 3PL bids (use normalize_3pl_quotes) or audit contracts (use check_3pl_sla_shrinkage_clauses). monthly_order_volume <300 routes strictly to self-serve tools rather than 3PLs, and service_surface="cgmp_lot_tracked_3pl" requires active third-party GFSI/SQF/BRCGS audits (<730 days old). Omit evaluation_date for today UTC. Filters capability and audit records neutrally with ranking_influenced_by_referra
