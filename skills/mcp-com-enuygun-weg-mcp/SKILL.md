# Wingie Enuygun MCP

Search and compare flights, hotels, buses, and car rentals with ENUYGUN's MCP.

Hosted MCP server `https://ai.enuygun.com/mcp`, listed in the official MCP registry as `com.enuygun/weg-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Page of an existing booking** (`search.weg_mcp_get_booking_lookup_link.search`): Get the link of the ENUYGUN page where the user opens a booking they already have: a flight, bus, rental car or hotel. Used when the user asks about such a booking, for example its details or cancellation. The page asks for the booking code and the surname; this tool takes only the product. The booking's details and the actions it allows are on that page.
