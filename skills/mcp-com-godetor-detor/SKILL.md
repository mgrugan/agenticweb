# Socials by Detor

Find and book a seat at a small group dinner, brunch or drinks with new people in your city.

Hosted MCP server `https://mcp.godetor.com/mcp`, listed in the official MCP registry as `com.godetor/detor`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Socials tables** (`media.detor_search.search`): Free-text search over upcoming Socials tables (evenings where strangers share one table). Returns one result per table evening, each with a link to book it. Understands a city name and words like "women", "couples", "brunch" or "speed dating"; a query with nothing recognisable returns the soonest evenings. Returns nothing about other guests, and books nothing.
- **Search Socials tables** (`media.detor_table_search.search`): Finds upcoming Socials tables that are on sale (evenings where strangers share one table over a meal), with the date, price and a link to book each one on the Socials website. Filters by city, date range, table kind, meal category and who the table is for. Returns nothing about other guests, and books nothing.
- **Socials table vocabulary** (`media.detor_table_taxonomy.get`): Returns the exact values table_search accepts for kind, category and audience, each with what it means. Use it to turn a phrase like "a dinner for expats" into the right filters.
- **Where Detor is open** (`media.detor_city_status.get`): Lists the cities where Socials runs tables, or answers whether one named city is open. A city that is not on the list has nothing to book.
