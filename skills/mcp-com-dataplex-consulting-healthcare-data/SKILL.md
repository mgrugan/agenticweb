# com.dataplex-consulting/healthcare-data

US healthcare data for AI agents: CMS, FDA adverse events, CDC, NPPES NPI. Keyless, real samples.

Hosted MCP server `https://mcp.dataplex-consulting.com/mcp`, listed in the official MCP registry as `com.dataplex-consulting/healthcare-data`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Products** (`data.healthcare_data_list_products.get`): List all Dataplex healthcare data products: CMS provider, facility, nursing home and prior authorization compliance data, FDA adverse events (FAERS/MAUDE), CDC public health statistics, NPPES NPI provider records, hospital and Medicaid spending. Returns slug, name, one-liner, price, and links for each.
- **Search Health Datasets** (`data.healthcare_data_search_health_datasets.search`): Search Dataplex healthcare datasets by keyword (e.g. 'Medicare physician spending', 'nursing home compliance', 'prior authorization CMS-0057', 'FDA adverse events', 'NPI provider', 'CDC drug overdose deaths'). Matches product names and descriptions, 300+ CMS feed titles, 1,500+ CDC dataset names, and column names; returns matching products with the specific feeds, datasets and columns that matched.
- **Get Pricing** (`data.healthcare_data_get_pricing.get`): Machine-readable pricing for all Dataplex products: monthly price, free-trial link, Snowflake Marketplace listing URL.
