# Star Wars API & MCP server (swapi.build)

Free remote Star Wars MCP server (SWAPI data): people, films, planets, starships. No API key.

Hosted MCP server `https://swapi.build/mcp`, listed in the official MCP registry as `build.swapi/star-wars`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Star Wars resources** (`developer.star_wars_sw_list.get`): Lists every entity of one Star Wars resource type as a JSON array (Episodes I-VI data). Responses are large (all 82 PEOPLE, about 38 KB); to find a single entity, prefer sw_search, then sw_get; for a compact index pass fields, e.g. ["name"] (about 5 KB).
- **Random Star Wars entity** (`developer.star_wars_sw_random.get`): Returns one random Star Wars entity of the given resource type as a JSON object. Each call can return a different entity, so it is not idempotent. Useful for demos and quizzes; to fetch a specific entity use sw_search or sw_get.
