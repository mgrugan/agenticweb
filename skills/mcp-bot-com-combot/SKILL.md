# Com.Bot

Facts about Com.Bot, the WhatsApp Business API platform: plans, channels and site search.

Hosted MCP server `https://com.bot/mcp`, listed in the official MCP registry as `bot.com/combot`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Com.Bot brand facts** (`search.combot_get_brand_facts.get`): Every verified fact about Com.Bot: what it is, pricing, what is included, policies and what not to state. Use this before describing Com.Bot.
- **Pricing** (`search.combot_get_pricing.get`): Com.Bot plans and prices, and what each includes.
- **Services and features** (`search.combot_list_services.get`): What Com.Bot offers (channels, features or services), each with a one-line description.
- **Search com.bot** (`search.combot_search_site.search`): Search every page on com.bot by keywords. Returns titles, URLs, markdown URLs and descriptions; read a result with get_page.
