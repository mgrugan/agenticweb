# BeatCompetitors

Check what AI can read on any website, find a rival's public ads and posts, and look up our tools.

Hosted MCP server `https://beatcompetitors.com/mcp`, listed in the official MCP registry as `com.beatcompetitors/website`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BeatCompetitors** (`search.website_search.search`): Search BeatCompetitors' public pages: tools, pricing, how-to guides, blog posts and comparisons. Returns the best matches with an id, title, URL and one-paragraph summary. Pass an id to `fetch` to read the whole page.
- **List BeatCompetitors tools** (`search.website_list_tools.get`): List the tools BeatCompetitors sells, with what each one does, whether it is live or on a waitlist, and what its credits pay for. Each tool gets one line here, and `get_tool` has the rest. Filter by suite or status. This describes the tools and does not run them.
- **Get pricing** (`search.website_get_pricing.get`): Get BeatCompetitors' current credit packs in US dollars, the price per credit, what each pack covers, an example month beside the prices of six separate apps, the accounts a customer can connect, and the rules on subscriptions, expiry and refunds. Use `list_tools` for what each tool costs to run.
