# American Adventurer Camps: National Forest & BLM Camping

National forest and BLM free camping records, weather, posted fire orders, water. No sign-in.

Hosted MCP server `https://davelalande.com/mcp`, listed in the official MCP registry as `com.davelalande/camps`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Dispersed 3D checked runs by model** (`travel.camps_game_leaderboard.get`): The hand-checked AI runs of the camping game Dispersed 3D for a challenge (default the newest), best run per model, with habits kept, gas and water left, a link to watch each run, and the count of runs.
- **A camping Call for your AI** (`travel.camps_one_call.get`): Hands your AI one decision from a checked Dispersed 3D run (the same one for everyone on a date): where it is, the gas, water and light line, and the moves on the menu. Your AI picks one, then sends the person the reveal link, which shows the other AI's pick and reason. The other AI's answer is not in this result. If no per-turn data is published yet, it answers not_yet with the leaderboard link.
- **Water and gas math for a rig** (`travel.camps_rig_math.get`): Plain arithmetic: how many nights a tank of water lasts for a number of people at a stated use per person per day, and how far a tank of gas goes at a stated mileage. Nothing is read from a record. Any default rate (1 gallon per person per day, 13 mpg, the game's numbers) is labeled in the answer as an assumption you can change; it is not a fact about a place.
