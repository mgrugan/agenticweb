# AI Calendar by hype or slop

Live AI releases, launches, model shutdowns, API prices and funding rounds, checked every hour.

Hosted MCP server `https://hypeorslop.com/mcp`, listed in the official MCP registry as `com.hypeorslop/ai-calendar`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What is new in AI** (`developer.ai_calendar_whats_new.get`): AI releases, launches, new models with API prices, price changes, funding rounds, research papers and policy news from the last hours or days, newest first. Use for "what did OpenAI release today", "AI news this week", "new models this month".
- **Upcoming AI dates** (`developer.ai_calendar_upcoming_ai_events.get`): What is coming in AI, soonest first: expected launches, model shutdowns, conferences, legal and policy deadlines. Use for "what AI launches are coming", "when does GPT-4o shut down", "AI conferences in January".
- **Search AI events** (`developer.ai_calendar_search_ai_events.search`): Search every AI event we have (releases, launches, shutdowns, prices, funding, papers, policy, conferences) by words, company, kind and date range.
- **Find AI models** (`developer.ai_calendar_find_models.search`): AI models with API prices: filter by company, words, open weights, minimum context window, maximum input price (USD per 1M tokens) and input or output kind (text, image, audio, video). Sort by newest, cheapest or longest context.
- **Model shutdowns** (`developer.ai_calendar_model_shutdowns.get`): Which AI models shut down when, with the recommended replacement, from each provider's own deprecation page. Soonest first.
- **Is it out yet** (`developer.ai_calendar_launch_status.get`): Announced, rumored and rolling-out AI models, apps and features, and whether each one is out yet (stage, who can use it, expected date, history).
