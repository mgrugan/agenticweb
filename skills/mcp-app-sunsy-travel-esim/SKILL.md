# Sunsy Travel eSIM

Travel eSIM data plans for 200+ destinations: find a plan, check your phone, get an order link.

Hosted MCP server `https://mcp.sunsy.app/mcp`, listed in the official MCP registry as `app.sunsy/travel-esim`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search eSIM destinations** (`travel.travel_esim_search_destinations.search`): Finds the travel eSIM destinations that match a country, city, island or region name (for example Thailand, Bali, Europe). Returns matching countries and multi-country regions with their destination code, the lowest current plan price and the destination page on sunsy.app. Limitations: only destinations in the Sunsy catalog; country and region names are understood in many languages, but not every city is known; read-only.
- **Estimate travel data needed** (`travel.travel_esim_estimate_data_needed.get`): Estimates how much mobile data a trip needs. Deterministic: days × typical daily use for the chosen level (light 0.3 GB/day: maps, messaging, email; typical 0.7 GB/day: plus ride and booking apps and some social media; heavy 1.5 GB/day: lots of video, video calls or hotspot) plus a 10% buffer, rounded up to a common plan size. Limitations: a rough guide only; actual use varies with apps, video quality and Wi-Fi availability.
- **Get eSIM install help** (`travel.travel_esim_get_install_help.get`): Use this when the user asks how to install or set up a travel eSIM, what to switch on after landing, or why the eSIM has no internet. Returns the Sunsy step-by-step guide for iPhone or Android (Samsung Galaxy, Google Pixel and similar), optionally limited to one topic, with a link to the full guide. Limitations: general guidance only; it cannot see or change the user's phone or eSIM.
