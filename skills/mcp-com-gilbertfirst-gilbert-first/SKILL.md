# Gilbert First

Gilbert, AZ: new restaurant openings from public records, events, best-of lists, council agendas.

Hosted MCP server `https://gilbertfirst.com/mcp?src=mcp`, listed in the official MCP registry as `com.gilbertfirst/gilbert-first`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **New restaurants and shops coming to Gilbert** (`places.gilbert_first_gilbert_openings.get`): Use for "what is opening in Gilbert", "new restaurants in Gilbert AZ", "is <name> coming to Gilbert", "what is opening near SanTan Village / Agritopia / Downtown". Returns places from the Town of Gilbert liquor-license list and county permits with what the record says (filed, confirmed or already open), area, address, council vote date and the source link. Never states an opening date.
- **Things to do in Gilbert: events** (`places.gilbert_first_gilbert_events.get`): Use for "things to do in Gilbert this weekend", "events in Gilbert today", "free events in Gilbert", or events on given dates. Returns events in Gilbert, AZ from the Town of Gilbert calendar and Eventbrite with date, time, venue, free flag and a link. Without dates it returns the next 7 days.
- **Best places in Gilbert by Google rating** (`places.gilbert_first_gilbert_best_of.get`): Use for "best brunch in Gilbert", "top coffee shops in Gilbert AZ", "best breweries / Mexican food / dentists / gyms / HVAC / pool service in Gilbert". Ranks places in the Gilbert First directory by Google rating, then review count, with a minimum number of reviews (default 50). Ratings are Google's, with the as-of date.
- **Gilbert Town Council: upcoming items** (`places.gilbert_first_gilbert_council_watch.get`): Use for "what is on the Gilbert council agenda", "when does the council vote on <name>'s liquor license", rezonings and development items. Returns upcoming Town Council meetings, the liquor, zoning and development items on published agendas, and liquor licenses waiting for a vote.
