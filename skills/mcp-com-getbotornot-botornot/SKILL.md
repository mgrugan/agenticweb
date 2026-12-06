# BotOrNot

Is a trading bot legit? Sourced bot fact sheets, regulator scam records and on-chain results.

Hosted MCP server `https://getbotornot.com/mcp`, listed in the official MCP registry as `com.getbotornot/botornot`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **check_bot** (`tools.botornot_check_bot.get`): Check a trading bot name or website/domain against BotOrNot's sourced bot directory and every regulator scam record (SEC, CFTC and a state regulator crypto scam tracker). Returns a verdict (watchlist_match, documented_bot, both, no_record) with source URLs. no_record is NOT proof of safety.
- **get_prediction_markets** (`tools.botornot_get_prediction_markets.get`): Prediction-market venues (Kalshi, Polymarket US, Gemini Predictions) with their CFTC status and official sources, plus the documented prediction-market bots and their report cards.
- **list_bots** (`tools.botornot_list_bots.get`): List documented trading bots (slug, name, category, report card, official_url). Optionally filter by category or report card result.
- **search_scams** (`tools.botornot_search_scams.search`): Search regulator scam and enforcement records (SEC, CFTC and a state regulator crypto scam tracker) by name, website or keyword. Every record has an official source URL. Regulator complaints are allegations until resolved.
- **get_changes** (`tools.botornot_get_changes.get`): Recent change events: new regulator cases, new state scam-tracker reports, bot shutdowns, report-card changes and keyword-matched SEC/CFTC releases. Optionally filter by bot slug.
- **get_incidents** (`tools.botornot_get_incidents.get`): Verified security incidents (hacks, exploits, key leaks) at trading bots: date, what happened, users affected, estimated loss as named in the sources, refund status and source URLs. Optionally filter by bot slug.
