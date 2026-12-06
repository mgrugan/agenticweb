# bitHuman

Animated AI characters in your chat: short clips of a character saying your words, or a live talk.

Hosted MCP server `https://mcp.bithuman.ai/mcp`, listed in the official MCP registry as `ai.bithuman/characters`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List characters** (`tools.characters_list_characters.get`): List the bitHuman house characters that can speak. Each has an id (pass it as `character` to make_character_video or talk_to_character), a name, a short description, a picture URL and `talk` (true when talk_to_character is open for it). No arguments and read-only; one call per conversation is enough. Only these characters can speak: real people, photos and custom voices are not supported.
