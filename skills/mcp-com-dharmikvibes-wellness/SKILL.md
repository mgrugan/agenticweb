# DharmikVibes Wellness

Spiritual wellness journeys, retreats and sessions across India, with plans and published prices

Hosted MCP server `https://wellness.dharmikvibes.com/mcp`, listed in the official MCP registry as `com.dharmikvibes/wellness`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search retreats and experiences** (`tools.wellness_search.search`): Search DharmikVibes yatras, darshan trips, ashram and forest retreats, experiences, group sessions, travel-help pages and pilgrimage articles. Returns ids, titles, URLs and a snippet; pass an id to fetch for the full text.
- **List retreats, yatras and experiences** (`tools.wellness_list_trips.get`): Every yatra, ashram or forest retreat, experience and group session in this app, with place, duration, the published price label and its kind (from_price, indicative, on_enquiry), how it is booked and the page URL. Optional type filter: "journey", "retreat", "experience" or "session".
- **Booking contact** (`tools.wellness_booking_contact.get`): How to reach the DharmikVibes retreats desk (WhatsApp number, email, enquiry page, partner email) and how booking works. This server cannot book or take payment.
- **Travel and pilgrimage reading** (`tools.wellness_list_travel_articles.get`): Recent pilgrimage and travel articles from the DharmikVibes blog shown on the site, with date, teaser and link.
