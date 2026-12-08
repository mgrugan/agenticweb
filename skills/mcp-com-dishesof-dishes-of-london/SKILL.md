# Dishes of London

Find a dish in London by area, postcode, price, diet and serving time. Free, read-only, no key.

Hosted MCP server `https://dishesof.com/mcp`, listed in the official MCP registry as `com.dishesof/dishes-of-london`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Dishes of London covers** (`shopping.dishes_of_london_list_coverage.get`): The boroughs and neighbourhoods Dishes of London covers (with venue counts), the dish categories it groups menus into, and the diet filters find_dishes accepts. Call it when you need a valid area name, or to tell someone whether their part of London is covered yet. Read-only.
- **Search Dishes of London** (`shopping.dishes_of_london_search_site.search`): Keyword search over every published page on Dishes of London (https://dishesof.com): titles, descriptions, headings and full text. Returns up to 10 pages (max 25) with URL, last-updated date, a one-line description and a snippet around the match. Read-only; cite the page URL. Use get_page for a page's full text.
- **List pages** (`shopping.dishes_of_london_list_pages.get`): Every published page on Dishes of London (https://dishesof.com), newest first, with URL, section, last-updated date and description. 2154 pages in total; filter by section and page through with offset.
