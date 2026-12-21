# Storra for Brands

Find real charity stories a brand could fund as a campaign. Read-only, no sign-in.

Hosted MCP server `https://mcp.getstorra.com/brands`, listed in the official MCP registry as `com.getstorra/brands`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find campaign stories** (`search.brands_find_campaign_stories.search`): Search real charity stories a brand could fund as a cause-marketing campaign. Start here to find stories, then call get_campaign_story with a result's slug for the full detail. Every argument is optional and the filters combine (all must match). Query words are matched against titles, summaries, charities, causes and places; results are ranked by match strength, then by Storra's own ranking. Omit query to browse the top stories. Returns up to `limit` summaries (slug, title, cause, place, charity, country and a story page link to share with the user) plus total_matches. Reads public data only; 
- **List causes** (`search.brands_list_causes.get`): List the causes stories are filed under, with how many stories each has, most first. Call it to show what areas are covered, or before find_campaign_stories to pick a value for its cause filter; it returns no stories itself. Pass country to count only that country's stories.
