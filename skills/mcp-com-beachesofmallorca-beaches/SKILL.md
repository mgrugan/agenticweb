# Beaches of Mallorca

Live swimming and family conditions and reviewed guides for 77 Mallorca beaches

Hosted MCP server `https://beachesofmallorca.com/mcp`, listed in the official MCP registry as `com.beachesofmallorca/beaches`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current beach conditions** (`tools.beaches_get_conditions.get`): Current swimming and family scores (0 to 10) with water temperature, wave height and wind for Mallorca beaches, from the hourly forecast and official AEMET warnings. Optionally filter to one beach or one region. Each answer states when it was generated and until when it is valid.
- **Best beaches right now** (`tools.beaches_best_beaches_now.get`): The Mallorca beaches ranked by conditions score, with provisional seasonal crowd estimates shown separately. Only beaches with a valid current forecast are included.
- **Wind-sheltered beaches right now** (`tools.beaches_sheltered_beaches_now.get`): Identifies today’s dominant wind across Mallorca and returns coves whose coastal orientation faces away from the wind, with water temperature, wave height, scores and offshore-drift cautions.
- **Mallorca sea temperatures right now** (`tools.beaches_sea_temperatures_now.get`): Live sea-surface water temperatures across Mallorca’s 5 coasts, with island min/median/max and the warmest and coolest beaches right now.
- **List beaches** (`tools.beaches_list_beaches.get`): All beaches covered by the site, with slug, name, municipality and region. Use a slug with get_beach_guide or get_conditions.
