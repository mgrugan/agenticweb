# Quilco Marketplace

Find and book local businesses across the US: restaurants, salons, home services, health, lawyers.

Hosted MCP server `https://quilco.app/mcp`, listed in the official MCP registry as `app.quilco/marketplace`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find businesses** (`shopping.marketplace_search_services.search`): Use this when the person wants to find, look at or compare businesses or services in the US: a haircut or barber, nails, massage or spa, dentist or doctor, restaurants, a gym or class, a plumber, electrician, roofer or cleaner, an auto shop or detailer, a lawyer or accountant, and more (e.g. 'good sushi near me', 'who does fades in Phoenix', 'my sink is leaking'). To book something without a business in mind, book_for_me does it in one step. Returns the best few real businesses, only the kind asked for, near 'near' (the person's city) unless the person asks for their whole state or the whole U
