# Déstaire

A curated guide to exceptional hotels and private stays, with editorial content and city guides.

Hosted MCP server `https://destaire.com/mcp`, listed in the official MCP registry as `com.destaire/destaire`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search stays** (`tools.destaire_search_stays.search`): Find hotels and private stays by plain words, with optional filters for country, destination, collection, amenities, and a nightly budget in euros. Best matches first. Gives each stay's page URL, place, short description, and "from" rate.
- **List destinations and collections** (`tools.destaire_list_destinations.get`): The countries and destinations that have stays, and the collections (Coast, City, Mountain…), each with its number of stays. Their names and slugs are the filters of search_stays.
- **List articles** (`tools.destaire_list_articles.get`): The travel writing, newest first: title, standfirst, author, category, date, and page URL.
- **List city guides** (`tools.destaire_list_guides.get`): The city guides on sale: city, standfirst, price, and the URL of the page where a reader can buy the guide.
