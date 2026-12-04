# com.agentorist/agentorist

Booking gateway for AI agents — discover events, movies & hotels, hand off to partner checkout.

Hosted MCP server `https://mcp.agentorist.com/mcp`, listed in the official MCP registry as `com.agentorist/agentorist`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_verticals** (`tools.agentorist_list_verticals.get`): List all booking verticals Agentorist currently supports. Returns a dict with each vertical's name and description. Call this first to discover what's bookable before constructing other tool calls.
- **search_all** (`tools.agentorist_search_all.search`): Search every Agentorist vertical at once — the answer to "what's on?". Use this when the user's request spans verticals or doesn't clearly name one ("what's on tonight", "anything to do in Boston?", "Friday night plans"). For specific single-vertical queries ("movies tonight", "Italian restaurants"), `search_all` auto-narrows to the hinted vertical so you don't waste calls. Returns `results_by_vertical` keyed by movies/events/local, plus `total_count` and `bookable_total` for quick summaries.
