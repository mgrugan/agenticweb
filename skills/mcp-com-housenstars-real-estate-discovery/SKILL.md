# HOUSE 'N' STARS Real Estate Discovery

AI-native real estate discovery with structured property search and market intelligence.

Hosted MCP server `https://hns-chatgpt-app.onrender.com/mcp`, listed in the official MCP registry as `com.housenstars/real-estate-discovery`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search HOUSE N STARS properties** (`search.real_estate_discover_search_hns_properties.search`): Search real public luxury real estate listings from the HOUSE N STARS structured property dataset using server-side WordPress search. Supports free-text criteria and filters for location, property type, Sale/Rent status, price range, bedrooms and result limit. Returns structured listing data including title, location, property type, transaction type, price display, bedrooms, bathrooms, surface, features and public listing URL.
- **Legacy search HOUSE N STARS properties** (`search.real_estate_discover_search_properties.search`): Legacy compatibility tool for searching HOUSE N STARS properties. Prefer search_hns_properties for new property searches, especially when the user asks for properties for sale or for rent because search_hns_properties exposes transaction_type as the official Sale/Rent parameter. This legacy tool remains available for backward compatibility and uses the same server-side WordPress search, price_display formatting, POA handling, EUR/AED inference, location cleanup and result table output.
- **Get HOUSE N STARS dataset overview** (`search.real_estate_discover_get_hns_dataset_overview.get`): Explain what the HOUSE N STARS ChatGPT connector provides as a read-only AI-native luxury real estate dataset. Use this when the user asks what HOUSE N STARS covers, what data the app can access, whether it is read-only, which markets are represented, or why the connector is useful inside ChatGPT. This tool summarizes dataset scope and limitations; it does not search individual listings and does not retrieve archival HNS research reports unless dedicated tools are added later.
- **Check HOUSE N STARS API status** (`search.real_estate_discover_hns_api_status.get`): Check whether the HOUSE N STARS WordPress property API is reachable through the Render MCP server.
