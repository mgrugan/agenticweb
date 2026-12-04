# Buy Vignette Pass — European motorway vignettes

Which motorway vignettes a car trip in Europe needs, with prices and toll caveats.

Hosted MCP server `https://buyvignettepass.com/mcp`, listed in the official MCP registry as `com.buyvignettepass/vignettes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Vignette countries and prices** (`travel.vignettes_list_vignette_countries.get`): Every country with a car vignette we cover (AT, CZ, SK, HU, SI, RO, BG, CH) and all its products with official price and total in EUR.
- **Cities accepted by name** (`travel.vignettes_list_cities.get`): City names (and local spellings) accepted by get_route_vignettes. ISO country codes are accepted too.
