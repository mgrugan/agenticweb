# Boatopoly

Sell and find boats on Boatopoly, the boat marketplace, right from your AI chat.

Hosted MCP server `https://boatopoly.com/functions/v1/ai-import-mcp`, listed in the official MCP registry as `com.boatopoly/boatopoly`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Boatopoly import guide** (`shopping.boatopoly_get_import_guide.get`): Returns how to describe boats for Boatopoly: the fields of one boat with their units, the boat types with their current categories, the allowed values and an example. Call it once before handing boats over.
- **Search boats for sale on Boatopoly** (`shopping.boatopoly_search_boats.search`): Searches the boats for sale on Boatopoly (active adverts) with the filters of the website's search: words (manufacturer, model, words of the title or description, or an advert number), the boat type, the manufacturer, the model, new or used, the country, the price in euros, the length in metres and the year built. Returns the matching boats (price, length, year, place, the link to each advert) and the number of matches, at most 20 per call; get_boat gives the details of one.
