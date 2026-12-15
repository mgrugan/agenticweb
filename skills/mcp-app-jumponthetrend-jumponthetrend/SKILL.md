# Jump on the Trend

Find viral AI video trends and templates, and put your face, a friend or your pet in them.

Hosted MCP server `https://jumponthetrend.app/mcp`, listed in the official MCP registry as `app.jumponthetrend/jumponthetrend`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI video trends** (`media.jumponthetrend_search_trends.search`): Search Jump on the Trend's live AI video trends and templates by name, meme, song, scene or topic (e.g. 'locker room', 'dog bartender', 'christmas', 'couple dance'). Optional filters: category and who's in it. Returns each trend's name, what happens in it, who can star, length, price and page link. An empty query lists the current top trends.
- **Top trends right now** (`media.jumponthetrend_top_trends.get`): The trends doing best on Jump on the Trend right now, best first, with what's hot, rising and new this week.
- **List categories** (`media.jumponthetrend_list_categories.get`): The categories trends are filed under (pets, dance, couples, memes, seasons in season...) with how many trends each has.
- **How it works and prices** (`media.jumponthetrend_how_it_works.get`): How making a video works on Jump on the Trend, what's free, and today's prices.
- **Make a short drama starring yourself** (`media.jumponthetrend_short_drama.get`): For a person who wants to star in an AI short drama (a ReelShort-style micro drama: billionaire CEO reveal, revenge, rejected by the alpha, wedding objection, mafia boss, tearjerker reunion...). Returns matching drama templates, each with a page where the script is written free, the scene is filmed by AI actors with real dialogue, and the person's face goes onto the lead from one selfie (free preview; 10 or 15 seconds paid). Leave the query empty for the most popular. Nothing is made from chat; give the person the link.
- **Search** (`media.jumponthetrend_search.search`): Search Jump on the Trend's AI video trends. Returns ids to pass to fetch.
