# HotelShortlist

Independent hotel research from guest reviews: bed bugs, pests, noise and hidden fees.

Hosted MCP server `https://hotelshortlist.com/mcp`, listed in the official MCP registry as `com.hotelshortlist/hotel-research`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search hotel research** (`travel.hotel_research_search_hotels.search`): Find HotelShortlist research pages for hotels by hotel name or city. Returns page links; each page shows the review findings and the analysis date.
- **Membership terms** (`travel.hotel_research_get_membership_info.get`): What HotelShortlist membership costs, how the fee works and how the research is made.
- **Who HotelShortlist is for** (`travel.hotel_research_list_pitch_lanes.get`): The offers for travellers, tour operators, travel designers and agents, hotel owners and hotel chains, with links and WhatsApp contact.
- **How to apply** (`travel.hotel_research_start_membership_application.get`): The link and steps for applying for membership. The person applies themselves; this tool submits nothing.
