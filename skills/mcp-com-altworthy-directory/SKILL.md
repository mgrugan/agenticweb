# Altworthy

Find software that no tech giant owns: 5,600 alternatives, with a source for every fact.

Hosted MCP server `https://altworthy.com/mcp`, listed in the official MCP registry as `com.altworthy/directory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search all products** (`search.directory_search_products.search`): Searches the catalogue by keyword, category, country, region or platform. Filters include open source, self-hosting and free plans.
- **List apps, categories and countries** (`search.directory_list_options.get`): Lists apps, tech giants, categories, regions, countries, platforms or acquisitions, with catalogue identifiers and counts where available.
- **Go through a list of products** (`search.directory_list_products.get`): Products in a category, country or region, from one company or changed since a day, with everything we know: facts with sources, owner, categories, platforms, prices, icon, pictures and what they replace. Sorted by slug, 25 at most per page. The next_cursor field identifies the next page, if any.
- **Go through a list of companies** (`search.directory_list_companies.get`): Companies by name or country, with their founding year, website, icon and number of products. Sorted by slug, 25 at most per page. The next_cursor field identifies the next page, if any.
- **List what needs checking** (`search.directory_list_work.get`): Lists products with missing facts or the oldest checks.
