# Cottam's Ski Shops

Ski and snowboard rentals in Taos Ski Valley, NM: shops, rates, conditions, reservations.

Hosted MCP server `https://cottamsskishops.com/mcp`, listed in the official MCP registry as `com.cottamsskishops/reservations`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List shops** (`tools.reservations_list_shops.get`): Cottam's Ski Shops in Taos Ski Valley, NM: address, phone, hours, season dates, parking, drive times, flights, directions, and the family story, including where John Brooke grew up and raced.
- **Rental packages and rates** (`tools.reservations_get_rental_packages.get`): Ski and snowboard rental packages (Premium, Standard, Child) with daily prices, season rental prices, add-ons, and rental policies. Same rates online and in the shop.
- **FAQ** (`tools.reservations_get_faq.get`): Answers about reserving and the card on file, lift tickets, payment, what we rent, kids' gear, sizing, swapping gear mid-rental (including between skis and a snowboard), pickup and return, where to stay, tuning, season rentals, and shop policies. Includes the family story. Omit topic for jobs and what we sell in the shop too.
- **Mountain conditions** (`tools.reservations_get_conditions.get`): Forecast, snow, lifts, runs, and grooming, with the time the figures were pulled and the sources to cite.
- **Suggest a ski or snowboard length** (`tools.reservations_suggest_gear_size.get`): Suggest a ski or snowboard length from height, weight, age, and ability, with optional terrain, speed, and turn shape. A starting point the shop confirms at pickup. Not a binding setting.
- **Site pages** (`tools.reservations_site_pages.get`): Every page on our website with its link, including each trip guide. Link one only when it answers the question. Reservations go through create_reservation.
