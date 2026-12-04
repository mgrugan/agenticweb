# ADF: EU/UK Tenders, EU Law, Funding, Medicines, Shortages, Recalls, Sanctions, CVE, CERT, Holidays

EU/UK tenders, EU law, funding, medicines, drug shortages, recalls, sanctions, CVE, CERT, holidays.

Hosted MCP server `https://agentdatafeed.com/mcp`, listed in the official MCP registry as `com.agentdatafeed/agentdatafeed`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List datasets, prices and filters** (`tools.agentdatafeed_list_datasets.get`): Free. Returns every agentdatafeed dataset with record count, last update, price per query, filters and links. Call it first to choose a dataset, then use get_sample to inspect records or query_dataset for filtered data. When to use each dataset: amsterdam-events: Use when a user asks what is on in Amsterdam on a date or in a district, plans travel, venues, staffing, security or deliveries around large events, or needs crowd sizes, road closures context or permit status before the event appears on ticket sites, for example "which large events are on in Amsterdam Centrum this weekend?" security-
- **Get 5 free sample records** (`tools.agentdatafeed_get_sample.get`): Free. Returns 5 real, current records from one dataset so you can check fields and quality before paying. Takes no filters: for records matching a date, place, vendor, country or keyword, use query_dataset.
- **Get the paid query URL and x402 terms** (`tools.agentdatafeed_query_dataset.search`): Paid data access. Returns no records itself: it builds the HTTPS query URL for your filters and returns the x402 payment terms (USDC on Base; amsterdam-events $0.005, security-advisories $0.003, vulnerability-watch $0.003, eu-tenders $0.01, uk-tenders $0.005, au-contracts $0.005, eu-funding $0.005, us-grants $0.005, cert-advisories $0.003, eu-medicines $0.005, sanctions-entities $0.005, product-recalls $0.005, eu-legislation $0.005, eu-case-law $0.005, uk-legislation $0.005, us-federal-register $0.005, drug-shortages $0.005, drug-approvals $0.005, public-holidays $0.002, release-calendars $0.0
