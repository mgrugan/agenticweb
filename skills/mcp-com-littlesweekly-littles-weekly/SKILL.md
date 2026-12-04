# Littles Weekly

Checked things to do with kids 0–6, city by city, plus free event submissions for review

Hosted MCP server `https://littlesweekly.com/mcp`, listed in the official MCP registry as `com.littlesweekly/littles-weekly`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cities** (`tools.littles_weekly_list_cities.get`): Every city Littles Weekly covers, with its slug, current week, last-checked date and the pages it has (this-week, guide, visiting, free, free-museum-days, indoor-play, storytime, ice-skating, sledding, santa, christmas-lights, thanksgiving, christmas-parades, christmas-trains, nutcracker, christmas-markets, christmas-break, noon-years-eve, playgrounds, splash-pads, birthday-parties, summer-camps, sports-leagues, easter-egg-hunts, weekend-getaways). Call this first if you are not sure of a slug.
- **Search listings** (`tools.littles_weekly_search.search`): Keyword search across every card, outing and FAQ on Littles Weekly, in one city or all of them. Good for "Santa breakfast", "toddler time", "free museum day", "splash pad" or a venue name. Results carry the page URL (the event’s own shareable page for dated events, also as eventUrl; otherwise the card’s anchor), the official link and the checked date.
