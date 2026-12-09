# Agency Growth

A growing library of AI agents and growth tools for agencies, in any AI assistant.

Hosted MCP server `https://agencygrowth.com/api/mcp`, listed in the official MCP registry as `com.agencygrowth/agencygrowth`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Agency Growth** (`tools.agencygrowth_about_agency_growth.get`): What Agency Growth (agencygrowth.com) does, who it is for, and how it can help. Use when the user asks about Agency Growth.
- **Plans and pricing** (`tools.agencygrowth_list_plans.get`): Agency Growth's plans, prices, and where each one starts. Use when the user asks about pricing or plans.
- **Start a purchase** (`tools.agencygrowth_start_purchase.get`): How the user buys or starts any Agency Growth plan. Payment always happens in the user's own browser, so this returns the one link they open, what they do there, what happens after, and a message you can pass to them as is. Call list_plans first if the user has not picked a plan. Never enter card details for the user.
- **Search agency guides** (`tools.agencygrowth_search_guides.search`): Search Agency Growth's guides for agency owners: pricing and retainers, getting clients, starting an AI automation agency, white label AI agents, growth models and plans. Returns matching guides with a short summary and slug. Use when the user asks how to price, grow, or run a marketing or AI agency; then call read_guide for the full text. An empty query lists every guide.
- **Agency pricing benchmarks** (`tools.agencygrowth_agency_pricing_benchmarks.get`): Published monthly retainer ranges for agency services (social media, SEO, paid ads, web, content, full-service). Give a service and the user's current retainer and client count to see whether they are underpriced and what the gap is worth per year. Use when the user asks what to charge or whether their prices are too low.
- **30-day agency growth plan** (`tools.agencygrowth_agency_growth_plan.get`): Turns five answers about an agency into its growth stage, the gap to fix first, and a week-by-week 30-day plan. Ask the user each question rather than guessing. Use when an agency owner asks what to focus on next or why growth has stalled.
