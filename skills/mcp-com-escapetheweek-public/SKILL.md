# Escape the Week

Plan and price Friday-to-Monday city weekends in 42 cities, then get a booking plan.

Hosted MCP server `https://escapetheweek.com/mcp/public`, listed in the official MCP registry as `com.escapetheweek/public`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities** (`shopping.public_list_cities.get`): List the cities that have published weekends, with their slug, IATA airport code, currency and the twelve monthly season factors (1.0 = shoulder season; higher is dearer). Paged.
- **List traveller types** (`shopping.public_list_personas.get`): List the personas (the kind of traveller an itinerary is written for, e.g. foodie or collector) with their slug and audience: party_shapes (solo, couple, friends, family, multigen), children (boolean) and pace (relaxed, steady, brisk). Persona slugs are used with city slugs to name an itinerary. Paged.
- **List departure cities** (`shopping.public_list_origins.get`): List the origins a trip can start from: slug (the origin parameter), name and IATA airport code. Unpaged.
- **List budget levels** (`shopping.public_list_pricing_tiers.get`): List the budget tiers in display order (cheap, modest, expensive, luxury, ultra); the name is the tier parameter's value.
- **List price multipliers** (`shopping.public_list_pricing_multipliers.get`): List every price multiplier: for each (tier, dimension) the factor applied to the modest-tier price. Dimensions are sight, culture, dining, lodging, transport and flight.
- **List weekend itineraries** (`shopping.public_list_published_itineraries.get`): The public index: every published itinerary with its city and persona slugs, title, summary, names, step counts and the sum of its steps' costs in integer cents (currency EUR unless the city says otherwise). It lists every (city, persona) weekend that exists.
