# Clatterkit sound effects

Search sound effects and music for videos and games, play previews, and download free CC0 sounds.

Hosted MCP server `https://clatterkit.com/mcp/sounds`, listed in the official MCP registry as `com.clatterkit/sounds`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search sounds** (`media.sounds_search_sounds.search`): Search Clatterkit's sound effects and music. Plain words or a whole scene work ("heavy metal door slam", "whoosh for a fast transition", "background music for a scary edit"); synonyms and typos are handled. Each result has a preview_url to stream (free), a page_url, its license, and download_url. Downloads a day: 5 without an account, 30 with a free account (a sound downloaded once stays free), Pro and Max unlimited. Leave query empty to list the newest sounds.
- **List sound sets** (`media.sounds_list_sound_sets.get`): The ready-made sound sets for get_sound_set, with the slots each one fills.
- **List categories** (`media.sounds_list_categories.get`): The kinds of sound on Clatterkit (Impacts, Whooshes, UI, Music ...) with how many sounds and free sounds each has, plus licensing and All-Access price.
- **Account status** (`media.sounds_account_status.get`): Whether the person is signed in to Clatterkit, and what their account has: plan and downloads, plus links to upgrade once paid plans open.
- **List projects** (`media.sounds_list_projects.get`): The person's projects (games and videos with Clatterkit sounds saved by save_project_sounds), with how many sounds each has and how many swaps are waiting. Signed in only.
