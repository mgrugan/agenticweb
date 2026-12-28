# Claude Code Games

Free browser games made with Claude and other AI tools, plus games to play with Claude in chat.

Hosted MCP server `https://claudecodegames.com/mcp`, listed in the official MCP registry as `com.claudecodegames/claude-code-games`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find games to play** (`developer.claude_code_games_find_games.search`): Use this when someone wants a browser game to play, e.g. "a quick puzzle game on my phone", "racing games", "a 2 player game for one keyboard", "games made with Claude". Returns matching free games with a one-line hook, genre, how it was made and the page link to play it.
- **Pick a random game** (`developer.claude_code_games_random_game.get`): Use this when someone says they're bored or wants any game to play right now. Optional genre and phone filters.
- **Games to play with Claude in chat** (`developer.claude_code_games_chat_games.get`): Use this when someone wants to play a game inside this chat (20 Questions, Hangman, a text adventure, trivia, riddles and more). Returns each game's ready-to-use prompt and the first reply Claude gave when it was tested. Start the game by following the prompt yourself.
