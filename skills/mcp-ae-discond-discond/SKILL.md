# Discond

UAE restaurant picks and live discounts across Fazaa, The Entertainer, Talabat and more.

Hosted MCP server `https://mcp.discond.ae/mcp`, listed in the official MCP registry as `ae.discond/discond`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Discond discounts** (`places.discond_discond_find_discounts.search`): Search UAE merchants with live discounts on Discond by free text, place (emirate or area such as "Dubai Marina"), coordinates, discount provider, or category. Returns merchants with links; when the user is signed in to Discond it also returns their best current offers.
- **Find venues** (`places.discond_discond_find_venues.search`): Find UAE restaurants, cafés and other venues near an area or landmark (e.g. "Burj Khalifa", "Dubai Marina", "Yas Island") that fit a cuisine, a budget per person and must-haves such as alcohol, kids or outdoor seating. Each venue says which asks are confirmed and which are not known, with a short description when we have one, price per person, rating, photos, any live Discond deal and a link. A whole emirate is too wide: the result then names what is missing.
- **Autocomplete merchants** (`places.discond_discond_autocomplete_busines.get`): Typo-tolerant autocomplete of UAE merchant names on Discond. Returns matching merchant ids and names for partial or misspelled input.
- **List categories** (`places.discond_discond_list_categories.get`): List Discond merchant categories with ids, optionally filtered by name.
- **List providers** (`places.discond_discond_list_providers.get`): List the discount providers Discond covers (for example Fazaa, The Entertainer, Talabat) with ids and offer counts, optionally filtered by name.
