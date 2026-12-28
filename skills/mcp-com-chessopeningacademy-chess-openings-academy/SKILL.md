# Chess Openings Academy

Free chess openings, verified puzzles and study guides in English, French and Arabic.

Hosted MCP server `https://chessopeningacademy.com/mcp`, listed in the official MCP registry as `com.chessopeningacademy/chess-openings-academy`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search chess openings** (`tools.chess_openings_acade_search_openings.search`): Search the Chess Openings Academy library of chess openings by name (any language), ECO code (e.g. B90) or first moves (e.g. "1.e4 c5"). Filters: side the opening is played with, level. Returns names, ECO codes, first moves and the page URL of each opening. With no query, lists the library.
- **List puzzle themes** (`tools.chess_openings_acade_list_puzzle_themes.get`): The tactical themes of the verified chess puzzles (for example fork, pin, back-rank mate) with the number of puzzles in each.
- **Get a chess puzzle** (`tools.chess_openings_acade_get_puzzle.get`): One verified chess puzzle: position (FEN), side to move, goal, level, themes, a hint and the page URL. By default the solution is NOT included so the user can solve it; set include_solution to true only when the user asks for the answer. Without id, returns the puzzle of the day, or a puzzle matching theme and level.
- **Latest chess articles** (`tools.chess_openings_acade_latest_articles.get`): Recent articles of Chess Openings Academy (chess news, guides, opening explanations) with a short excerpt and the URL. Optional keyword search.
- **Get a study guide outline** (`tools.chess_openings_acade_get_study_guide.get`): Outline of a study guide of the site: road-to-1200 (structured path for beginners up to about 1200 rating), learn-chess (rules and first steps) or app (the free Android app). Returns the summary, the section headings and the URL to read it.
