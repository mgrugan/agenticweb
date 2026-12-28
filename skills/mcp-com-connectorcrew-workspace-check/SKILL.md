# Google Workspace MCP Migration Check by ConnectorCrew.com

Check if a Gmail, Drive or Calendar agent must move to Google's MCP servers. Read-only, no sign-in.

Hosted MCP server `https://connectorcrew.com/workspace-check/mcp`, listed in the official MCP registry as `com.connectorcrew/workspace-check`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check the Workspace AI rule** (`tools.workspace_check_check_workspace_rule.get`): Compares how an app uses Google Workspace data with the MCP requirement in Google's Workspace AI Tools Addendum, and returns which case it matches, the clause, the dates and the questions still open. Use when someone asks whether their agent or app has to move to Google's MCP servers. This is not legal advice and not a Google service.
- **Find Workspace API calls** (`tools.workspace_check_find_workspace_calls.search`): Reads pasted source code and lists the Google Workspace REST methods it calls, such as gmail.users.messages.list, with line numbers and how sure each match is. Use when someone shares code and wants to know which calls the rule could affect. Does not run the code.
