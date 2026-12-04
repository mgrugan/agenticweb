# OnMusic Songwriter

Free songwriting helper: song prompts, lyric checks, song structures, genre guides. No sign-in.

Hosted MCP server `https://mcp.onmusic.ai/songwriter`, listed in the official MCP registry as `ai.onmusic/songwriter`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a song structure** (`tools.songwriter_get_song_structure.get`): Returns a song structure for a genre and length (intro, verses, pre-chorus, chorus, bridge, drop, outro) with lines and syllables per section and what each section should say, plus a lyrics template with tags.
- **Suggest song ideas** (`tools.songwriter_suggest_song_ideas.get`): Suggests song concepts for an occasion or topic (birthday, wedding, anniversary, pet, jingle, workout, memorial and more): title, angle, genres and hook idea, plus the personal details worth including.
- **List song options** (`tools.songwriter_list_song_options.get`): Lists the genres, moods, vocal types, lengths, occasions and music models the other tools understand.
