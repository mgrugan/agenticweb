# Storefront Monday

New restaurants, shops and clinics by U.S. city or state, from public permits and licenses.

Hosted MCP server `https://storefrontmonday.netlify.app/mcp`, listed in the official MCP registry as `app.netlify.storefrontmonday/new-businesses`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **See every list** (`tools.new_businesses_list_lists.get`): Every list of new businesses on Storefront Monday, with how many places were added in the last 30 days and the page for each: city lists in Texas, Florida, California and St. Louis, new clinics in every state, Florida vacation rentals, Florida restaurants with new owners, and new child care centers in Texas.
- **Search the lists** (`tools.new_businesses_search.search`): Find lists of new businesses by topic or place. Returns list ids to use with fetch.
