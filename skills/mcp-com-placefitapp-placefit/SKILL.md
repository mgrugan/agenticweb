# PlaceFit

UK place evidence, letter grades and comparisons from official sources.

Hosted MCP server `https://mcp.placefitapp.com/mcp`, listed in the official MCP registry as `com.placefitapp/placefit`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search PlaceFit places** (`places.placefit_search.search`): Find UK places and postcodes in PlaceFit. Returns up to 8 results with id, title and canonical PlaceFit URL. Compatible with ChatGPT Deep Research and Company Knowledge.
- **Search UK places** (`places.placefit_search_places.search`): Search PlaceFit's directory, London boroughs and postcodes.io (places, postcodes and outcodes), ranked the same way as the PlaceFit website.
- **Get a PlaceFit place profile** (`places.placefit_get_place_profile.get`): Resolve a UK place, slug or postcode, load its cached PlaceFit snapshot, apply honesty guards, and return the deterministic letter grade (or an explicit coverage gap), cited measures, unscored context, gaps and attributions.
- **Find England places matching a brief** (`places.placefit_find_places_matching_brief.search`): Rank up to 10 English cities, towns, suburbs or villages from PlaceFit's national index for a brief. Wales and Scotland are not in the index. Full national lists stay behind the PlaceFit Pass.
