# Afefehub reviews

Authentic video and voice-note reviews of businesses across Africa. Read-only, no sign-in.

Hosted MCP server `https://api.afefehub.com/mcp`, listed in the official MCP registry as `com.afefehub/afefehub`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`media.afefehub_search_businesses.search`): Search Afefehub for reviewed businesses by name, dish, product, service or area. Args: query: free text, e.g. "suya", "Mama Cass", "braids Lekki" country: optional ISO-3166 alpha-2 code, e.g. NG, GH, KE city: optional city or area; only businesses in it, e.g. Lagos or Lekki category: optional category, one of the values in the categories list limit: 1-20 results
- **Top-rated businesses** (`media.afefehub_top_businesses.get`): Best-reviewed businesses in a country, optionally in one city and category (e.g. best restaurants in Lagos: country="NG", city="Lagos", category="restaurant"). Ranked by the share of reviewers who recommend the place, with a small prior so one review cannot top the list, blended with the 1-5 star average where reviewers gave one. Args: country: ISO-3166 alpha-2 code, e.g. NG city: optional city name category: optional category, one of the values in the categories list limit: 1-25 results
- **How to submit a review** (`media.afefehub_how_to_submit_review.get`): How someone can add their own review of a business to Afefehub.
