# StoreData: Shopify store database

Search 70,000+ live Shopify stores by country, apps, theme and niche, and look up any store.

Hosted MCP server `https://getstoredata.com/mcp`, listed in the official MCP registry as `com.getstoredata/storedata`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Shopify stores** (`shopping.storedata_search_shopify_stores.search`): Count live Shopify stores matching filters (countries, apps installed, theme, niche, has a public email) and show the top matches, ranked by how good a sales lead they are. Returns the count, where the stores are, the price of the full list as a CSV with contact emails, and a link to download it.
- **List filter values** (`shopping.storedata_list_filters.get`): List the countries, apps, themes or niches you can filter by, with how many live Shopify stores have each. Optionally narrow with a search word.
