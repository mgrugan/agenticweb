# Neattrim

Trim, compress, convert, caption and translate media. Runs on Neattrim's servers.

Hosted MCP server `https://api.neattrim.com/mcp`, listed in the official MCP registry as `com.neattrim/core`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get capabilities** (`tools.core_get_capabilities.get`): Lists what this server can do: tools, accepted formats, per-file limits for the signed-in account and how much of the account's monthly allowance is left. Call this before a large job or when the user asks what is possible. Works without sign-in.
