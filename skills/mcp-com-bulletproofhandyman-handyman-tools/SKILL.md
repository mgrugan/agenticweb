# Bulletproof Handyman

Ray Duke's free handyman-business tools: videos, how-tos, tool kit, city pricing, licensing rules.

Hosted MCP server `https://bulletproofhandyman.com/mcp/public`, listed in the official MCP registry as `com.bulletproofhandyman/handyman-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Bulletproof Handyman and this server** (`tools.handyman_tools_get_started.get`): What Bulletproof Handyman is, what these public tools cover, the free tools on bulletproofhandyman.com, and how a handyman connects his own free account to save work (rates, Rate Book, budgets, estimates). Call this first if the person asks what this server can do or wants to save anything.
- **Search Ray's videos** (`tools.handyman_tools_search_videos.search`): Search Ray Duke's YouTube videos for handymen (pricing, estimating, licensing, tools, getting customers, running the business). Returns matching moments with the video title, a link that starts at the right second and the transcript text.
- **Ray's starter tool kit** (`tools.handyman_tools_tool_kit_list.get`): Ray's recommended tool kit for starting a handyman business (the Startup Budget Builder's tool list): categories, each tool with its new price, a used price, whether it's optional, Ray's note, and a Home Depot link. With no category, returns the categories; pass category (name or id) or search for the tools, 50 at a time.
- **Upcoming events** (`tools.handyman_tools_upcoming_events.get`): Upcoming public events on bulletproofhandyman.com (classes, meetups, webinars): dates, place, price and the page to register, soonest first, 10 at a time. Registration happens on the site.
