# KAYQ - Armenian website catalogue

Search KAYQ, the Armenian website catalogue: listings, categories, topics, top sites, site status.

Hosted MCP server `https://kayq.am/mcp`, listed in the official MCP registry as `am.kayq/catalogue`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Categories and topics** (`search.catalogue_list_categories.get`): The categories of KAYQ (banks, stores, travel, IT, health...) and the topics inside each (car rental, job sites, hotels...), with how many websites each holds and its page. Use the slugs with search_websites and most_visited.
- **Most visited Armenian websites** (`search.catalogue_most_visited.get`): The websites KAYQ visitors opened most in the last 30 days, overall or in one category, with the number of visits.
