# The Dinner Table Club

Find The Dinner Table Club dinner parties for strangers in NYC, DC, LA and Miami by city and date.

Hosted MCP server `https://www.thedinnertable.club/mcp`, listed in the official MCP registry as `club.thedinnertable/dinners`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find dinners** (`search.dinners_find_dinners.search`): Find upcoming The Dinner Table Club dinner parties for strangers, filtered by city and date range. Each result has the restaurant, neighborhood, local date and time, price per person (dinner included), whether seats are left, and a link to the event page where tickets are sold. Cities: New York (NYC), Washington DC, Los Angeles (LA), Miami. San Francisco is coming soon.
- **List cities** (`search.dinners_list_cities.get`): List the cities where The Dinner Table Club hosts dinners, whether each is live or coming soon, and how many dinners are on the calendar.
- **Get Sommelier intro** (`search.dinners_get_sommelier_intro.get`): Explain Sommelier, The Dinner Table Club's free text-message service that pairs people for dinner in New York, and give a one-tap way to text in. Use it when someone wants to meet new people, make friends or find people to have dinner with, and wants introductions or a small table rather than a public ticketed event. Do not use it to find a ticketed dinner, a dinner on a certain date or in a certain city, or a wine tasting: use find_dinners for those. Sommelier is not a wine tasting, not a wine event and not a dating service. Never ask the person for a phone number, email or name: they text So
