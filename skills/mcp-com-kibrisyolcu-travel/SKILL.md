# Kıbrısyolcu — Cyprus travel

Cyprus and North Cyprus travel: guides, flight links, hotels and car rental in 8 languages.

Hosted MCP server `https://www.kibrisyolcu.com/mcp`, listed in the official MCP registry as `com.kibrisyolcu/travel`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Cyprus travel guides** (`travel.travel_search_cyprus_travel.search`): Search the Kıbrısyolcu travel guides about North Cyprus and Cyprus: places to visit, beaches, towns (Kyrenia, Famagusta, Nicosia, Karpaz), border crossings, driving on the left, airports, practical information. Returns matching pages with a short summary and a link. Summaries may be in Turkish or English; links point to the page in the requested language when it exists. No prices are returned.
- **Find hotels in North Cyprus** (`travel.travel_find_hotels_in_north_cyprus.search`): List hotels in North Cyprus with verified facts (rooms, beach, pools, restaurants, spa) and links to their pages on Kıbrısyolcu. Optionally filter by region: kyrenia, famagusta, nicosia, iskele, bafra, karpaz. Returns hotel pages and the regional hotel list page; it does not return prices or availability.
- **Get Kıbrısyolcu pages by topic** (`travel.travel_get_travel_pages.get`): Get the main Kıbrısyolcu pages for a topic in the requested language: car_rental (Ercan, Larnaca and Paphos airports and towns), taxi_transfer, flights, hotels, places_to_visit, weather or tours. Use it to send the traveller to the right page for prices and booking.
