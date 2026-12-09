# Pulga

Read-only search of Québec's bilingual classifieds: ads, categories, filters, places.

Hosted MCP server `https://mcp.pulga.ca`, listed in the official MCP registry as `ca.pulga/marketplace`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories, or the filters of one category** (`search.marketplace_list_categories.get`): Without an argument, returns the categories and subcategories with their ids. With a category id, returns the filters the search accepts for it (names, kinds and allowed values). Call it first, to turn what the user wants (a car, an apartment, a job) into a category id, then again with that id before filtering. Sans argument, retourne les catégories et sous-catégories avec leurs identifiants. Avec un identifiant de catégorie, retourne les filtres que la recherche accepte pour elle (noms, types et valeurs permises). À appeler en premier, pour traduire ce que veut l'utilisateur (une voiture, un 
- **Search classified ads** (`search.marketplace_search_ads.search`): Searches the live ads of the Québec marketplace and returns one short page of cards (title, price, place, date, link), at most five per page and a few pages per search. Call it for any request to find, compare or browse ads; narrow it with a category id, a place name (add radius_km for 'near' or 'around', nearest first), a price range and filters rather than paging. For an area that is not a place name (a neighbourhood, a region such as 'West Island'), give the area's centre as latitude and longitude with radius_km. A place name that is not exact or is ambiguous returns choices to ask the user
