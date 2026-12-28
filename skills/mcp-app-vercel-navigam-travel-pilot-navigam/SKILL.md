# NAVIGAM Travel Day

Plan a sample walking day in 16 languages with meal breaks, maps and nearby searches. No bookings.

Hosted MCP server `https://navigam-travel-pilot.vercel.app/api/mcp`, listed in the official MCP registry as `app.vercel.navigam-travel-pilot/navigam`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan a day trip** (`travel.navigam_navigam_sample_day.get`): תכנון יום טיול עם תחנות, ארוחות ומפה לשיתוף. Build a timed sightseeing day for a public destination with meal breaks, walking links and a shareable map in preview.url. No date required. Regional suggestions may require transfers. Hours, routes and availability are unverified.
- **Find capitals and government seats** (`travel.navigam_navigam_capitals.get`): List or filter world capitals and seats of government by region, city or country in English or Hebrew. An empty query lists the region. Pages start at 1 and results include role labels.
- **Translate a travel phrase** (`travel.navigam_navigam_phrasebook.get`): Translate a preset travel phrase between two supported languages for one of the listed topics.
