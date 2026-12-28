# Cozy Grid Games

4 deterministic, solver-verified logic puzzles (Onet, No-Guess Minesweeper, Block, Drop Tactics).

Hosted MCP server `https://mcp.cozygridgames.com/mcp`, listed in the official MCP registry as `com.cozygridgames/puzzles`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Puzzle Games** (`tools.puzzles_list_games.get`): List all 4 deterministic solver-verified puzzle games available on Cozy Grid Games MCP server with their rules, modes, and action schemas.
- **Start New Puzzle Game** (`tools.puzzles_game_new.get`): Start a new deterministic puzzle session and receive a stateless session_token plus ASCII board_text and structured JSON state.
