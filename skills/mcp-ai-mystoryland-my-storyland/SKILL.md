# My Storyland: Books and Travel

Find places behind a book, grouped by region. View a route on a map and divide its stops into days.

Hosted MCP server `https://mystoryland.ai/mcp`, listed in the official MCP registry as `ai.mystoryland/my-storyland`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find books set in a place** (`travel.my_storyland_find_books_for_place.search`): Find books set in a real place: a city, region or country. Use it when the reader names a place and asks what to read before going, or which stories happen there; it is the reverse of search_book_places. Returns books with their authors, why each fits, and whether the story is set there (set here) or only shares its feeling (in the spirit), plus a link to the place's reading list on mystoryland.ai. A name that can't be found on a map, or that names several places, returns a short message with places to choose from instead. Each call uses one search from the daily free allowance.
- **Browse public journeys** (`travel.my_storyland_list_public_journeys.get`): Browse the Library of public journeys that readers made and shared on My Storyland, newest first. Use it when the reader wants ideas, or asks which books or places already have a journey; pass a query to look for a book, author or place. Returns each journey's book and author, region and country, days and stops, and its mystoryland.ai/i/ link. Pass that link to get_literary_route or plan_trip to read the stops at no cost. It runs no new search and spends nothing; for a book with no journey yet, use search_book_places.
