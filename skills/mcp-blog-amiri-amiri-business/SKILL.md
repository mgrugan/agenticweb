# blog.amiri/amiri-business

Live Amiri store catalog, Victoria Tour & Adventure and Cyrus IELTS data for AI assistants.

Hosted MCP server `https://mcp.amiri.blog/mcp`, listed in the official MCP registry as `blog.amiri/amiri-business`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Victoria Tour & Adventure** (`shopping.amiri_business_tour_search.search`): Use when a user asks to plan a trip, build a one-day or multi-day itinerary, find day trips, tours or things to do, or asks about visiting a destination in the USA or Canada, including Victoria, Vancouver, Banff, Niagara Falls, Toronto, New York, Las Vegas, Los Angeles, San Francisco, Chicago, the Grand Canyon, Seattle, New Orleans, Orlando and Miami. Searches the live public pages of Victoria Tour & Adventure. Returns up to 10 matches, each with title, a short excerpt and the page URL. Call tour_page on a URL to read the full page.
- **Search Cyrus IELTS** (`shopping.amiri_business_ielts_search.search`): Use when a user asks about studying in Canada, Canadian study permits, or visitor, student or work visas for Canada. Searches the live public guidance pages of Cyrus IELTS. Returns up to 10 matches, each with title, a short excerpt and the page URL. For questions about an individual case, ielts_contact gives ways to reach Cyrus IELTS directly.
- **Cyrus IELTS Contact Details** (`shopping.amiri_business_ielts_contact.get`): Use when a user wants to talk to someone about studying in Canada or a Canadian visa, asks how to get personal help with their situation, or asks for Cyrus IELTS contact information. Returns the Cyrus IELTS email address, WhatsApp number and website.
