# Lansary Company Intelligence

Source-cited industrial company intelligence. Any MCP client, no sign-in; free search; x402 records.

Hosted MCP server `https://mcp.lansary.com/mcp`, listed in the official MCP registry as `com.lansary/company-intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find companies (free)** (`search.company_intelligence_lansary_search_companies.search`): Free. Return relevance-ranked company candidates with entity_ref and reference_token. Inspect identity_status, identity_name_conflict and rank_reason before choosing an entity.
- **Find entities in the DEE graph (free)** (`search.company_intelligence_lansary_search_graph_entitie.search`): Free estate-wide graph search. Finds graph-only suppliers, buyers, parents, primes, subsidiaries and listed entities that may not yet have a row in the materialised company-synthesis index. Returns exact entity_ref and reference_token. Person-role nodes are excluded.
- **Estate coverage (free)** (`search.company_intelligence_lansary_coverage.get`): Free. Counts of companies and sections held in the Lansary estate.
