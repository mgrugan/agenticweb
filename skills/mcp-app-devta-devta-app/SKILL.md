# Devta App - Hindu Panchang

Hindu panchang for 35 cities, Rahu Kaal, choghadiya, vrat dates, bhajans and naam jap guides.

Hosted MCP server `https://devta.app/mcp`, listed in the official MCP registry as `app.devta/devta-app`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Hindu panchang** (`tools.devta_app_get_panchang.get`): Hindu panchang (Vedic calendar) for a city and date: tithi, nakshatra, yoga, karana, lunar month, sunrise, sunset, Rahu Kaal, Abhijit and Brahma Muhurat. Optionally includes choghadiya. Tithi is the one at local sunrise.
- **Get upcoming vrats** (`tools.devta_app_get_upcoming_vrats.get`): Upcoming Ekadashi, Pradosh, Purnima, Amavasya, Sankashti Chaturthi and Masik Shivratri dates for a city, worked out from the tithi at local sunrise. Sampradaya rules can move a fast by a day.
- **Search bhajans and aartis** (`tools.devta_app_search_bhajans.search`): Search the Devta App collection of bhajans and aartis by title, deity or language, in Hindi or English. Returns page links with lyrics.
- **Search the Devta App blog** (`tools.devta_app_search_devta_blog.search`): Search Devta App blog posts in Hindi, English and Telugu about mantras, stotras, puja and naam jap. Returns titles, links and dates.
- **Get community sankalp counts** (`tools.devta_app_get_sankalp_counts.get`): Community naam jap totals for each shared sankalp (group chanting goal) in Devta App, with target and number of devotees. Refreshed about once a week; see updatedAt.
- **Get a Devta App page link** (`tools.devta_app_get_devta_page.get`): Get the devta.app page for a topic or deity, plus the Android app link.
