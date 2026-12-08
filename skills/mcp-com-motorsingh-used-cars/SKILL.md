# MotorSingh Used Cars India

Search ~1.5M used cars for sale across India by city, brand, model, price and year.

Hosted MCP server `https://www.motorsingh.com/mcp`, listed in the official MCP registry as `com.motorsingh/used-cars`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search used cars in India** (`shopping.used_cars_search_used_cars.search`): Search used cars for sale in India. All filters optional. Returns total count, listings (title, price in INR, year, kms, fuel, transmission, city, image, url) and a search_page_url with the full results.
- **Find a city** (`shopping.used_cars_find_city.search`): Look up Indian cities, localities or states by partial or misspelt name. Ranked best first (exact, starts-with, contains, typo; then by number of listings). Pass a returned slug as `city` to search_used_cars.
