# ERA Phuket Booking

Services, prices, free slots and booking at ERA Barbershop & Beauty Space, Phuket

Hosted MCP server `https://eraphuket.com/mcp`, listed in the official MCP registry as `com.eraphuket/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Salon info** (`tools.booking_get_salon_info.get`): Address (English and Thai for taxi drivers), map links, opening hours, phone/WhatsApp/Telegram, languages spoken and booking options of ERA in Bang Tao, Phuket.
- **Services & prices** (`tools.booking_list_services.get`): Search ERA services with current prices in THB, durations and master levels (ONE / PRO / PRIME). Use q for keywords in any language (e.g. "gel manicure", "балаяж", "beard").
- **Booking link** (`tools.booking_get_booking_link.get`): A link where the user can complete booking themselves, with the service and master preselected.
- **Search ERA** (`tools.booking_search.search`): Search ERA services, prices and salon information. Returns ids for fetch.
