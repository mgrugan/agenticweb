# Jerome Handy Wash

Read-only Jerome Handy Wash machines, prices, hours, payment methods, FAQ and contact links.

Hosted MCP server `https://jeromehandywash.com/mcp`, listed in the official MCP registry as `com.jeromehandywash/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Published wash and dryer times** (`tools.site_get_cycle_times.get`): Published quick, normal and heavy wash cycle times, typical drying time and dryer minutes purchased at each starting price and per extra quarter, in English or Spanish. These are site facts, not live machine timers or a drying guarantee.
- **Washers and dryers** (`tools.site_get_machines.get`): Every washer and dryer size at Jerome Handy Wash as the pricing page lists it: size, how many there are, the price and the notes on each card, plus the services page's machine description and its real cycle times. All Speed Queen. Counts are machines on site, not which are free right now (the live machine status tool gives that).
- **Prices** (`tools.site_get_pricing.get`): The pricing page: each washer and dryer price exactly as printed, what a typical wash and dry costs, vending prices, the 25 cent Scan to Pay surcharge note and the commercial or bulk note. Returns published prices without calculating custom totals.
- **How to pay** (`tools.site_get_payment_methods.get`): How you can pay at Jerome Handy Wash, as the pricing page lists it (coins, the change machine and the bills it takes, the ATM, cards, the Speed Queen app, Scan to Pay wallets), the surcharge note, the Speed Queen app location code and what the app does. Payment happens at the machine; nothing here takes one.
- **Location, hours and contact** (`tools.site_get_location_hours.get`): Where Jerome Handy Wash is and when it is open, from the contact page: address, hours, phone, email, mailing address and languages as listed, the page's own opening lines, the map and directions links, and the coordinates and opening hours from the page's structured data.
- **What is on site** (`tools.site_get_amenities.get`): What the store offers, from the services page: its feature cards, the full amenities list, what the space is like (parking, cameras, folding tables, benches, restroom, unattended), the softened water and the free Wi-Fi availability, with a services-page link for connection details.
