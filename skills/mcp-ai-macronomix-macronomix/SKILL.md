# Macronomix

Free economics game: govern Penny Islands or replay the 1973 oil shock, 2008 crunch, 2020 shutdown.

Hosted MCP server `https://macronomix.ai/mcp`, listed in the official MCP registry as `ai.macronomix/macronomix`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Penny Islands game modes** (`tools.macronomix_list_modes.get`): Lists the Penny Islands economics game modes, including three real-history scenarios (1973 oil shock, 2008 credit crunch, 2020 pandemic shutdown), and the rules.
- **Play a turn of Penny Islands** (`tools.macronomix_play_turn.get`): Plays the Penny Islands economics game: the user governs six fictional islands for 12 weeks, choosing one policy per event and balancing Treasury, Jobs, Affordability, Supply and Trust. Stateless: pass every pick so far in "choices" (A, B or C, oldest first). With no choices it starts the game and shows week 1. Each call returns the last result, the lesson, the indicators and the next event with its options; after 12 picks it returns the final score and, for history scenarios, what really happened.
- **Find an economics story** (`tools.macronomix_find_lesson.search`): Finds short Penny Islands stories that explain an economics idea through one decision (for example inflation, interest rates, tariffs, bank runs, price caps, rent control, automation, energy shocks, public goods). Returns the story, the options with their effects, and the lesson. Good for explaining a concept with a concrete example.
