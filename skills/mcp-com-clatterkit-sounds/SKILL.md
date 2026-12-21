# Clatterkit sound effects

Search sound effects and music for videos and games, play previews, and download free CC0 sounds.

Hosted MCP server `https://clatterkit.com/mcp/sounds`, listed in the official MCP registry as `com.clatterkit/sounds`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search sounds** (`media.sounds_search_sounds.search`): Find sound effects and music. Describe the sound in plain words ("heavy metal door slam", "whoosh for a fast transition"); synonyms and typos are handled. Best match first. good_matches says how many really fit; any after those are just the closest others. Each result has a description, length and preview_url to listen. narrow: what a short search like "door" could mean, to ask the person about. Several sounds for one game or video? Use get_sound_set: one call instead of many searches.
- **List sound sets** (`media.sounds_list_sound_sets.get`): The ready-made sets for get_sound_set and the slots in each.
- **List categories** (`media.sounds_list_categories.get`): The kinds of sound and how many of each there are, for the type filter.
- **Account status** (`media.sounds_account_status.get`): Whether the person is signed in, their plan, what they can download and how many credits they have left for new sounds.
