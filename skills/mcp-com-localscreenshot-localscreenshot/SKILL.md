# localscreenshot

Screenshot API for AI agents. Any public page as image or PDF, banners hidden, 227 countries.

Hosted MCP server `https://api.localscreenshot.com/mcp/free`, listed in the official MCP registry as `com.localscreenshot/localscreenshot`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Take a demo screenshot** (`developer.localscreenshot_take_demo_screenshot.get`): See what a localscreenshot result looks like: a real screenshot of one of our example pages. It does not capture a page of your choice. For that, create a free account and use the main MCP server with an API key.
- **List countries** (`developer.localscreenshot_list_countries.get`): List the countries a screenshot can be taken from, with their two-letter codes. Choosing a country needs an account: this free endpoint only lists them.
- **Get pricing** (`developer.localscreenshot_get_pricing.get`): What localscreenshot costs: the free credits every account gets each month, the limits of a free account, what a screenshot costs in credits, and where paid plans and credit packs start.
