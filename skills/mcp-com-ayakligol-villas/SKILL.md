# Ayaklı Göl Evleri

Pool villas in Köyceğiz, Turkey: availability, prices, area guide and booking requests.

Hosted MCP server `https://www.ayakligol.com/mcp`, listed in the official MCP registry as `com.ayakligol/villas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List villas** (`tools.villas_list_villas.get`): List all villas with capacity, bedrooms, bathrooms, size, area, pet policy, whether individual rooms can be booked online, a short summary and the page URL. Call this first when the user asks about options.
- **Policies and contact** (`tools.villas_policies_and_contact.get`): Frequently asked questions, cancellation policy, payment method, check-in/out times, address and contact details (phone, WhatsApp, email).
- **Explore the area** (`tools.villas_explore_area.get`): Places to see (beaches, coves, ancient sites, lake, hot springs…) and activities (sailing, kitesurfing, diving, boat trips, kayaking, rafting, birdwatching…) in the area from the Gulf of Gökova to Göcek, with region, who they suit, best seasons, Caretta's tip and page URL. Optional filters narrow the list.
- **Restaurant info** (`tools.villas_restaurant_info.get`): Ayaklı Göl Restaurant (our lakeside restaurant): opening hours, closures, announcements, table reservations and the menu with prices. Without category: hours, info and the list of menu categories. With category: the items and prices of that category.
- **Upcoming events** (`tools.villas_upcoming_events.get`): Upcoming events at Ayaklı Göl (live music, concerts, special nights…) with date, time and ticket link.
- **Site pages** (`tools.villas_site_pages.get`): Other pages of our website (about us, how to get here, house rules, groups, legal pages…): title, short summary and URL. Use page_text to read one.
