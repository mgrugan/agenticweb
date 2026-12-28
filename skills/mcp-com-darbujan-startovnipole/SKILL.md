# StartovníPole.cz

Czech online racing board game in the browser. Free beta.

Hosted MCP server `https://startovnipole.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/startovnipole`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.startovnipole_get_project_info.get`): Returns what StartovníPole.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.startovnipole_get_important_links.get`): Returns the main public pages of StartovníPole.cz with absolute URLs and short descriptions.
- **Časté otázky o hře** (`tools.startovnipole_search_game_faq.search`): Answers common questions about the board game StartovníPole: how to play, multiplayer, bots, mobile, price, beta status. Without a query it returns every question.
