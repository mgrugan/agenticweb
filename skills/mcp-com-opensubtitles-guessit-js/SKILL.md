# guessit-js

Parse movie and TV filenames: title, year, season, episode, codecs, languages, release group.

Hosted MCP server `https://guessit.opensubtitles.com/mcp`, listed in the official MCP registry as `com.opensubtitles/guessit-js`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List guessit properties** (`media.guessit_js_guessit_properties.get`): List every property guessit can return with its possible values (enum values such as source: ["Blu-ray", "Web", ...]; [null] for free-form ones such as title).
