# Faceabot JSON validator

Validate JSON (exact line and column of the first error), pretty-print or minify. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/json`, listed in the official MCP registry as `com.faceabot/json`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Validate JSON** (`tools.json_json_validate.get`): Checks whether a text is valid JSON. If not, gives the exact line, column and character position of the first error with the surrounding text; if yes, gives its type, size, depth and top-level keys. Use when: you must check JSON before using or sending it, or find why it does not parse. Example: {"text":"{\"a\": 1,}"}
