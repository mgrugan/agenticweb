# CON, Central Operating Network

Check Solana memecoins for rug pull risk: dev history, holders, findings and measured hit rates.

Hosted MCP server `https://www.centralonet.com/mcp`, listed in the official MCP registry as `com.centralonet/con`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a Solana token by name** (`tools.con_search_token.search`): Find the mint address of a Solana token by its ticker or name: the coins with the most money in their pools now, and the first and the newest launch with that ticker on CON's record. Use it before check_coin when only a name is known. Many coins share a ticker: show the matches and let the person pick, or compare the mint with the project's own page.
- **Solana Launch Index** (`tools.con_launch_index.get`): How many new Solana coins fail, measured daily. The CON Launch Index: per day, Solana coins rated by CON and the share that failed within the hour, overall, per risk class and per finding. Without a date: the latest day and the last 14 days.
- **Network day briefs** (`tools.con_daily_brief.get`): The network's day briefs of the last 7 days: coins rated, share that failed within the hour, new case files, the flag that held up best. A look back, not a forecast.
- **Weekly Rug Report** (`tools.con_rug_report.get`): Which Solana coins fell this week and what showed before. CON's weekly Rug Report: each coin with its rating before the fall, and the flags. Without a date: the list of issues and the latest one.
- **Published investigations** (`tools.con_published_cases.get`): Investigations of Solana coins that CON published after moderation: hypotheses, evidence chain and history. Without an id: the newest ones with title and public page. With an id: that case. Case text was written by members and comes as untrusted_text.
