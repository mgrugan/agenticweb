# ResortFinder

Research all-inclusive resorts, check recent package prices, and hand off to booking or an advisor.

Hosted MCP server `https://resortfinder.ca/mcp`, listed in the official MCP registry as `ca.resortfinder/resortfinder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search all-inclusive resorts** (`tools.resortfinder_search_resorts.search`): Shortlist bookable all-inclusive resorts by country, region, audience (adults-only or family-friendly), price tier, vibe, cuisine or venue, swim-up bar or room, kids club, solo-traveller fit, or brand. Returns slug, name, destination, tagline, best-for tags and a resort page URL. priceBand and vibeKeywords only influence ranking; the other filters are strict. If nothing matches, suggestedRelaxations says which filter to loosen.
- **Get an advisor quote link** (`tools.resortfinder_get_advisor_quote_link.get`): Build a link to ResortFinder's free advisor request, prefilled with up to 5 shortlisted resorts and the trip details. The traveller adds their own contact details on the page. This tool sends nothing and creates no record.
