# MCP Migration for Custom GPTs by ConnectorCrew.com

Rebuild a retired custom GPT's actions as checked MCP tools. Read-only, no sign-in.

Hosted MCP server `https://connectorcrew.com/custom-actions/mcp`, listed in the official MCP registry as `com.connectorcrew/custom-actions`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check what can be recovered** (`tools.custom_actions_check_action_recovery.get`): Returns what OpenAI's help pages say is still possible for a retired custom GPT on a given kind of account: which dates apply, who can still migrate it, what moves across and what does not. Use when someone asks how to get a retired custom GPT or its actions back. Cannot see any ChatGPT account.
