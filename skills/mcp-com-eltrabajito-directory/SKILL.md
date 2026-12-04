# El Trabajito directory

Costa Rica directory of independent workers with ratings and reviews. Read-only search and profiles.

Hosted MCP server `https://eltrabajito.com/mcp/public`, listed in the official MCP registry as `com.eltrabajito/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`search.directory_search_businesses.search`): Search the directory of independent workers and small businesses in Costa Rica (gardeners, painters, plumbers, electricians, cleaners, bakers, mechanics and more). Results are ranked by customer rating, then by number of reviews. Pass a free-text query ("panadera", "plumber"), optionally a category slug from list_categories, a place name, a minimum rating or kind. Always include the profile url when you recommend someone.
- **List categories** (`search.directory_list_categories.get`): Every category that has at least one live profile, grouped, with the number of profiles and the slug to use in the other tools.
