# Token Diet

Count tokens exactly for any text and see if it fits a 128K, 200K or 1M context window.

Hosted MCP server `https://tokendiet.clawhard.com/mcp`, listed in the official MCP registry as `com.clawhard/tokendiet`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Count the exact tokens in a text** (`tools.tokendiet_tokendiet_count_tokens.get`): Use when the user asks how many tokens a text, prompt, log, document or code paste is, whether it fits a context window (128K, 200K, 1M), or how big something is before they send it to an AI. Returns the exact o200k token count (GPT-4o family and later; Claude and Gemini usually within about 15%), plus words, characters and how much of each window it uses. Counts are exact for that tokenizer. Example: {"text": "<the text to measure>"}. Not for shortening text.
