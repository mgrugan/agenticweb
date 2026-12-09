# Grove Plant Care

Grove's plant care library: care cards, pet safety, plant finder and guides, in English and Spanish.

Hosted MCP server `https://www.groveplantcare.com/mcp`, listed in the official MCP registry as `com.groveplantcare/plant-library`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search plant care cards** (`tools.plant_library_search_plants.search`): Find care cards by common name, botanical name or synonym, in English or Spanish. Returns each match with its name, botanical name, slug, a one-line summary, the card URL and citations. If nothing matches, it says the plant is not in the library and gives the closest cards.
- **Find plants by need** (`tools.plant_library_find_plants.search`): Filter the library by what the cards already say. Every filter is optional and they combine. Returns each plant with its name, a one-line summary (which also gives the zones where it lives outdoors all year), the card URL and citations. When nothing matches all the filters, it relaxes light first, then difficulty, returns up to 5 cards and says in "message" and "relaxed_filters" which filter it relaxed. It never relaxes pet_safe.
- **Search Grove’s plant care content** (`tools.plant_library_search_content.search`): Search every published page: plant care cards, guides, collections and hubs, news, and help pages such as Getting started and About. Matches titles, headings, summaries and tags, in English or Spanish. Returns each page’s title, type, one-line summary, URL, language and the date it was last updated. If nothing matches, it says so and gives the closest pages. Read a result with get_page.
- **About the Grove Plant Care app** (`tools.plant_library_get_grove_app_info.get`): Facts about the Grove Plant Care app, taken from its website: what it does, features, plans and the free trial, where it is available, languages, and how a household shares it. Use it only when the user asks about the Grove Plant Care app. Every answer carries the App Store link and the site page the facts come from. It gives no prices: the App Store link shows current prices.
