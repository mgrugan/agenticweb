# DineScores

US restaurant health inspection grades (A/B/C/F) from official health department records.

Hosted MCP server `https://dinescores.com/mcp`, listed in the official MCP registry as `com.dinescores/dinescores`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lowest health grades in a city** (`places.dinescores_lowest_scores_in_city.get`): The restaurants with the lowest recent health inspection grades (F first, then C, lowest score first) in a city, from inspections in the last 18 months. Pass zip for one ZIP code of the city. Each has the reason for its grade (grade_reason) and the health department's own latest score where it publishes one (official_score_text).
- **Which places DineScores covers** (`places.dinescores_get_coverage.get`): States and cities DineScores has inspection data for, with restaurant counts and the latest inspection date. Pass a state for every city in it.
- **Search DineScores** (`places.dinescores_search.search`): Free-text search for restaurants, e.g. "Joe's Pizza Dallas TX" or "taco bell in Austin". Returns ids, titles and URLs; use fetch for the full inspection record.
