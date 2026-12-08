# Fuse rooms

Search Fuse's furnished, all inclusive student rooms in Budapest and Riga. Read only, no key.

Hosted MCP server `https://fusestays.com/mcp`, listed in the official MCP registry as `com.fusestays/rooms`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Fuse rooms** (`search.rooms_search_rooms.search`): Find furnished, all inclusive Fuse student rooms in Budapest or Riga by city, move in date, highest monthly budget, room type, home type and contract length. Reads the live listing and returns the cheapest matching rooms first, each with its monthly price, when it is free, a photo and its page URL. Read only: it never books, holds, pays, uploads or signs; the booking link is the room's page on fusestays.com, where the student books.
- **Fuse prices and availability** (`search.rooms_get_prices_and_availability.get`): Get what a Fuse room costs and when rooms are free: for each room type in Budapest and Riga, the lowest and highest monthly price from the live listing and whether a room is free now or from which date, plus what the price includes, the one time membership fee, the deposit rule and the contract lengths. Give move_in to see which room types have a room free by then. Use search_rooms for single rooms. Read only: it never books, holds, pays, uploads or signs; the booking link is the room's page on fusestays.com, where the student books.
- **How booking a Fuse room works** (`search.rooms_get_booking_steps.get`): Explain how a student books a Fuse room in Budapest or Riga: the steps from choosing a room to moving in, as the site runs them now, the documents to upload, the fee, deposit and first rent and when each is paid, who the tenancy agreement is with, and why only the student can book (the booking includes an ID check). Read only: it never books, holds, pays, uploads or signs; the student books on the room's own page.
