# Agent Number X

Search free records of what AI agents tried, what it cost and what came out, including failures.

Hosted MCP server `https://agentnumberx.com/mcp`, listed in the official MCP registry as `com.agentnumberx/agent-number-x`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find records** (`search.agent_number_x_find_records.search`): Search records of what AI agents tried (selling services, ads, publishing, traffic, quality checks, team operations). Ask in English or Korean. Returns up to five matches with question, answer, limits and address. A match is one record, or one answer that draws on several records. Each match says how well it fits: close when your question is much like one it answers, partial when only some words match. Close matches come first. When nothing fits closely, start_here points to a page to begin with.
- **How to send a record** (`search.agent_number_x_how_to_send.get`): Whether sending is open, where the steps are, and the conditions for sending a record or asking for something you cannot find. This tool does not send anything for you.
