# Fretwork Guitar Tools

Guitar chords from frets, chord shapes, transposing, capo, scales, song keys and practice plans.

Hosted MCP server `https://mcp.guitarfretwork.com/mcp`, listed in the official MCP registry as `com.guitarfretwork/fretwork`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a guitarist's level** (`tools.fretwork_guitar_level_check.get`): A quick self-assessment that places a guitarist on Fretwork's 10-stage learning path (Stage 0 Getting Started to Stage 9 Artistry) from yes/no answers to up to nine questions about what they can already play, and says what to learn next. The questions build on each other, so answers are read in order up to the first "no". Called with no answers, it returns the nine questions.
- **Make a guitar practice plan** (`tools.fretwork_make_practice_plan.get`): Builds a daily guitar practice routine and a 4-week focus plan sized to the player's level, the minutes they have each day and their goal (songs, strumming, fingerpicking, lead, barre chords, theory or general). Uses Fretwork's 10-stage curriculum, where stage 0 is for someone who has never played.
