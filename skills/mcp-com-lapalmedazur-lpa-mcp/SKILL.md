# La Palme d'Azur Cannes: hotel, aparthotel & resort

Live availability and prices: Cannes aparthotel & resort, sea-view apartments, 2 pools, near beaches

Hosted MCP server `https://www.lapalmedazur.com/mcp`, listed in the official MCP registry as `com.lapalmedazur/lpa-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Apartment types of the residence** (`travel.lpa_mcp_list_apartments.get`): The 7 apartment types of Residence La Palme d'Azur Cannes Verrerie (studios, 1- and 2-bedroom apartments, duplexes; sea or pool view) with capacity, surface, bathrooms, air conditioning, bedding per room, multilingual names and page URLs. No prices here: call search_availability with dates. `direct_only: true` marks the apartments sold exclusively on the official website (the studios), which no third-party platform lists.
- **Verified property facts** (`travel.lpa_mcp_get_property_facts.get`): Verified facts about Residence La Palme d'Azur Cannes Verrerie read from its database: name, address, phone, GPS, check-in and check-out times, security deposit, pets policy, parking, pools and their season, on-site services, distances to the beach, the Palais des Festivals, stations and the airport, spoken languages, Google rating. Use it for practical questions. It contains no prices: call search_availability for a quote.
