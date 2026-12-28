# AI Platforms List

Search a hand-checked list of AI tools and their plans, see deals, and list your own tool.

Hosted MCP server `https://aiplatformslist.com/mcp`, listed in the official MCP registry as `com.aiplatformslist/ai-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools** (`search.ai_tools_search_tools.search`): Search the checked list of AI tools by words, by category, by free or paid (pricing), or any mix. Each result says free or paid when known. Sponsored tools (at most 3 per category, taking turns each day) come at the top of a category and are marked.
- **Upcoming AI tool launches** (`search.ai_tools_list_upcoming.get`): AI tools that are not out yet and launch on a set day (launchAt, UTC), soonest first. Each joins the list on its launch day.
- **AI tool deals** (`search.ai_tools_list_deals.get`): Deals on AI tools, each one opened and checked: the deal, its price, code and end time. Live and coming deals, the soonest ending first. Paid top spots are marked sponsored.
- **List categories** (`search.ai_tools_list_categories.get`): The categories of the list, with how many tools each has.
- **Listing plans and prices** (`search.ai_tools_get_plans.get`): What it costs to list an AI tool, and the ways to pay (card on Stripe, or USDC with x402). Also what a guide or a blog post about it on this site costs, or a mention in one of our guides.
