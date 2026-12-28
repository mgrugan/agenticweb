# Kitchen Fix List

Count restaurants cited for pests, coolers, plumbing or cleaning by city, and what to do next.

Hosted MCP server `https://kitchenfixlist.netlify.app/mcp`, listed in the official MCP registry as `app.netlify.kitchenfixlist/restaurant-inspections`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Count restaurants written up** (`tools.restaurant_inspectio_count_writeups.get`): How many restaurants health inspectors wrote up in the last 30 days, by city and kind of problem, how many haven’t passed since, and how long passing usually takes. Counts only: restaurant names are never in here.
- **What to do after a bad inspection** (`tools.restaurant_inspectio_after_an_inspection.get`): Points a restaurant owner to plain steps for the problem an inspector wrote up, and what happens next in Florida and New York City.
- **Search the lists** (`tools.restaurant_inspectio_search.search`): Find counts by city and kind of problem. Returns ids to use with fetch.
