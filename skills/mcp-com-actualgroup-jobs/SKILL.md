# Actual group – offres d'emploi

Search Actual group job offers in France, find agencies and prepare applications.

Hosted MCP server `https://www.actualgroup.com/mcp`, listed in the official MCP registry as `com.actualgroup/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List offer filter values** (`search.jobs_list_offer_facets.get`): Exact filter values accepted by search_offers for one dimension (contract type, job family, industry or region), with the number of open offers for each. Optionally scoped by a query and a town.
- **Search job offers** (`search.jobs_search_offers.search`): Search the job offers (temporary work, fixed-term and permanent contracts) published by Actual group in France. Combine a free-text query with a town and filters. Filter values for contractType, family, industry and region must be exact French values: get them from list_offer_facets. Use get_offer with a result's slug for the full offer.
