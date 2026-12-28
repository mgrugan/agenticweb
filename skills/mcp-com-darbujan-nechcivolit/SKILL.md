# NechciVolit.cz

Sourced answers about Czech politics and the current members of the Czech parliament.

Hosted MCP server `https://nechcivolit.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/nechcivolit`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.nechcivolit_get_project_info.get`): Returns what NechciVolit.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.nechcivolit_get_important_links.get`): Returns the main public pages of NechciVolit.cz with absolute URLs and short descriptions.
- **Vyhledání odpovědi** (`tools.nechcivolit_search_political_answers.search`): Searches sourced answers about Czech politics, elections and public institutions. Returns the question, the start of the answer, the date of the last check and the URL. Returns at most 10.
- **Poslanci a senátoři** (`tools.nechcivolit_find_member_of_parliament.search`): Finds current members of the Czech Chamber of Deputies and the Senate by name, club, region or senate district. Returns at most 20.
