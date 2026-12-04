# Parksy

Free, no key. Find parking spaces and get parking fine help in AU, US, UK, CA, NZ and IE.

Hosted MCP server `https://mcp.parksy.com/mcp`, listed in the official MCP registry as `com.parksy/parksy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Parking Guides** (`search.parksy_parking_guides.get`): Search Parksy parking guides and articles: free and cheap parking, parking rates, fines and appeals, towing, disability parking, permits, signs, street rules, car storage and moving day, for a city or suburb or in general. Returns titles, short summaries, last-updated dates and links. Use this when a driver asks what to do or what the rules are (towed, clamped, fined, permits, signs). Details such as the city are optional.
- **Parking Fine Appeal Check** (`search.parksy_fine_appeal_check.get`): Checks how strong the grounds to appeal a parking fine or parking charge look, from yes/no answers (signs, markings, payment machine, notice details, valid ticket or permit, owner or keeper, mitigating circumstances, evidence). Returns likely grounds, where to send the appeal in that country, a deadline note and links to the Appeal Calculator and sample letters. Use this when someone asks about appealing, disputing or challenging a parking fine, ticket, citation, PCN or private parking charge, or about their chances of winning. All inputs are optional: pass what the driver has said and the cou
- **Sample Appeal Letters** (`search.parksy_sample_letters.get`): Lists Parksy sample letters for appealing a parking ticket (for example broken meter, not the driver, sold the car, paid but still fined, public holiday, apology), or returns the text of one letter with its page and PDF/TXT download links. Templates to adapt, not legal advice.
