# EVS Property — Costa del Sol homes

Homes for sale, long-term rentals and new builds on the Costa del Sol and in Málaga, Spain.

Hosted MCP server `https://mcp.evsproperty.com/mcp`, listed in the official MCP registry as `com.evsproperty.mcp/catalogue`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search EVS property listings** (`tools.catalogue_search_properties.search`): Searches the live EVS catalogue of homes for sale, long-term rentals and new builds in Málaga province and on the Costa del Sol (Spain) with exact filters. Returns the number of matches, up to 10 listings (price, size, area, highlights, photo, link to the listing page in the requested language) and search_url — the same search on evsproperty.com with every match. Place names can be written in any language or spelling (municipality, district or urbanisation: 'Marbella', 'Nueva Andalucía', 'La Cala de Mijas', 'Málaga'); list_locations shows the places covered. Rental prices are per month. keywor
- **List places covered by EVS** (`tools.catalogue_list_locations.get`): Municipalities and areas (districts, urbanisations) of Málaga province with EVS listings, with the number of homes for sale, for rent and new builds in each. Without a filter returns the 60 places with most listings.
- **How to contact EVS** (`tools.catalogue_get_contact_options.get`): How a person can contact EVS Property Group: office, opening hours, phone, WhatsApp, email, languages spoken and the contact page in the user's language. With a listing reference, also the agent in charge of that listing and the enquiry form on its page. This server does not send messages or collect personal data: the person contacts the agency through these links.
