# The Token Reporter

AI news, open-source projects, models and events from the last 30 days, searchable by meaning.

Hosted MCP server `https://tokenreporter.ai/mcp`, listed in the official MCP registry as `ai.tokenreporter/news`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI news and open-source projects** (`media.news_search.search`): Search the last 30 days of AI news, models, videos and events, and the open-source AI repositories and AI courses we track, by meaning. Use for a topic, product, company or a need in plain words ("a local app to transcribe meetings", "what is new with Claude Code", "a free course on agents"). Returns title, url, date, summary, what_to_do (a ready-made action per persona, to show with the result), for repos stars and stars gained this week, and for courses provider, price, level and length. Also returns official shutdown dates (model_dates) for any AI model named in the query, on OpenAI, Claude
- **What to do in AI this week** (`media.news_this_week.get`): The best items of the last 7 days, each with a one-line action (try, watch, update, attend, check…) for the given personas, plus recent retirements, security fixes and breaking changes (checks). Show each pick with its action (what_to_do) and link.
- **Today in AI** (`media.news_today.get`): Today’s edition only, each item with a one-line action for the given personas. Show each pick with its action (what_to_do) and link.
