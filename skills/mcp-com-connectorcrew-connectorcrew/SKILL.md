# ConnectorCrew

Check an MCP connector against Claude, ChatGPT and Copilot directory rules. Read-only, no sign-in.

Hosted MCP server `https://connectorcrew.com/mcp`, listed in the official MCP registry as `com.connectorcrew/connectorcrew`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get directory requirements** (`search.connectorcrew_get_directory_requirements.get`): Returns, for each directory and app marketplace, the fee, who submits, how review works and which sign-in it accepts, as read from each vendor's own pages, with the date read.
