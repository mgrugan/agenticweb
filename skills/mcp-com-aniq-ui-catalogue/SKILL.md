# Aniq-UI template catalogue

Search Aniq-UI Next.js templates and read their live prices, packages, features and demos.

Hosted MCP server `https://app.aniq-ui.com/api/catalogue/mcp`, listed in the official MCP registry as `com.aniq-ui/catalogue`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Aniq-UI templates** (`search.catalogue_search_templates.search`): Find Aniq-UI templates. With no arguments it lists the newest first. `query` matches names, descriptions, categories, tags and features, for example "restaurant" or "admin dashboard arabic". `category` takes a key from list-categories, `type` narrows to templates or bundles, and `freeOnly` or `maxPriceUsd` narrow by the price paid now. Each result has its live price in US dollars (with any discount running now), a short summary, the page to buy it on (pageUrl) and its demo. get-template has the packages and details.
- **List Aniq-UI template categories** (`search.catalogue_list_categories.get`): The categories of the Aniq-UI catalogue that hold at least one template, with how many each holds and its page. Pass a category's key to search-templates to list its templates.
