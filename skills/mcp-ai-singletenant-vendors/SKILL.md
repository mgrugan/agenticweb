# singletenant.ai vendor data

Single-tenant LLM hosting vendors: every fact with evidence level, source URL and check date.

Hosted MCP server `https://singletenant.ai/mcp`, listed in the official MCP registry as `ai.singletenant/vendors`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search vendors** (`data.vendors_search_vendors.search`): Find single-tenant LLM hosting vendors by facts. All filters are optional and combine with AND. Returns matches, a separate list of vendors whose fact is unknown (unconfirmed) for a filter, and a count of non-matches. With a certification filter, matches are only vendors whose source names the product; vendors whose source names only the parent service or the whole company are in service_or_company_matches, and an unclear scope is unknown. evidence_level is the minimum level (contractual > stated) for the certification if one is given, otherwise for data residency. Alphabetical; never ranked.
