# HuntsvilleLimousine.com

Huntsville and Muskoka black car and limo service: packages, fares and ride requests.

Hosted MCP server `https://huntsvillelimousine.com/api/mcp.php`, listed in the official MCP registry as `com.huntsvillelimousine/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search HuntsvilleLimousine.com** (`tools.booking_search_site.search`): Find HuntsvilleLimousine.com pages for an airport (YYZ, YTZ, YQA, YYB...), town or resort (Bracebridge, Port Carling, Deerhurst...), venue, event, hotel, route, package, service or travel topic. Returns titles, summaries and URLs with Markdown versions.
- **Booking options and policies** (`tools.booking_get_booking_options.get`): Services, vehicle classes, coverage, what every fixed fare includes, waiting and cancellation rules, contact channels and the booking page link.
- **Round-trip packages** (`tools.booking_get_packages.get`): Fixed-price round-trip packages from Huntsville (Toronto, Pearson, Billy Bishop, Niagara Falls, Ottawa and more) by vehicle class, all-in with HST included, and the secure Stripe pay link the traveller can open to pay. Never pay on the traveller's behalf.
- **One-way fare ranges** (`tools.booking_get_fares.get`): All-in planning fare ranges (CAD, HST included) from Huntsville Town Hall, 37 Main St E, Huntsville to airports, cities and venues by vehicle class, plus hourly rates. Never quote below the low end. The exact fixed fare is quoted by the reservation engine or the desk.
