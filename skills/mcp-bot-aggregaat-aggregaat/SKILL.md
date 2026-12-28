# Aggregaat

Telegram forwarding bot: live plans and prices, setup guides, troubleshooting, channel search.

Hosted MCP server `https://aggregaat.bot/api/mcp`, listed in the official MCP registry as `bot.aggregaat/aggregaat`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plans and prices** (`search.aggregaat_get_plans.get`): Current Aggregaat plans with live prices (USD by card, Telegram Stars), limits, the free trial, payment methods and any sale running now. Call this before quoting any price or limit.
- **Recommend a plan** (`search.aggregaat_recommend_plan.get`): Recommend the cheapest Aggregaat plan that covers what the user needs, with the reasons, the setup guides to follow and a link that opens the app on the plans screen.
- **Setup guide** (`search.aggregaat_get_setup_guide.get`): Step-by-step setup guide for one task, with the app's screen and button names in the user's language and a link that opens the right screen. Call without a topic to list topics.
- **Find channels** (`search.aggregaat_find_channels.search`): Search Aggregaat's catalog of public Telegram channels by name or @username. Returns channels with subscriber counts and a link that opens the app to add each one. Any public channel can also be added by @username even if it is not in the catalog.
- **Test keyword filters** (`search.aggregaat_test_keywords.get`): Check whether a sample post would pass a keyword filter, with the same matching Aggregaat uses: any letter case, inside longer words, and word forms (stems) for Russian, Ukrainian, Armenian, Turkish and English. Use it to tune keep and skip words before the user sets them in the app.
- **Explain a feature** (`search.aggregaat_explain_feature.get`): What one Aggregaat feature does, how it behaves, its limits and the Telegram rules that apply, with the matching setup guide. Call without a feature to list them.
