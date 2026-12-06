# KitchenWatt (US)

Search, filter and compare food processors in KitchenWatt's catalogue, with links to each page.

Hosted MCP server `https://kitchenwatt.com/mcp`, listed in the official MCP registry as `com.kitchenwatt/food-processors`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search models** (`search.food_processors_search_models.search`): Search the food processors in KitchenWatt's comparison, for the United States (Amazon.com, in English) or France (Amazon.fr, in French), by need (free text) and exact filters; returns name, brand, filter values, official data with its source and the link to the model's page on the site (today's price and ratings are there).
- **List filters** (`search.food_processors_list_filters.get`): The filters of KitchenWatt's food processors comparison: key, label, possible values or range and unit, and what each means.
- **List buying guides** (`search.food_processors_list_guides.get`): KitchenWatt's buying guides for food processors, with their address.
- **Search** (`search.food_processors_search.search`): Search the food processors in KitchenWatt's comparison, for the United States (Amazon.com, in English) or France (Amazon.fr, in French) (free text); returns each one's id, title and address.
