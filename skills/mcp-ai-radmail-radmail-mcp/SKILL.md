# ai.radmail/radmail-mcp

Email OS for agents - real-inbox search, triage, commitments, and a verifiable BEC hard-stop.

Hosted MCP server `https://radmail.ai/api/mcp/sandbox`, listed in the official MCP registry as `ai.radmail/radmail-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Triage the sample inbox** (`search.radmail_mcp_triage_inbox.get`): Rank RadMail's built-in sample inbox (six business emails) on two axes, importance and urgency. Returns each message's lane (Right Now, important but can wait, low) and any open promise on its thread, with overdue ones marked. Takes no input. Read-only.
- **List the Right Now lane** (`search.radmail_mcp_list_right_now.get`): Return only the Right Now lane of the sample inbox: messages that are both important and time-sensitive. Takes no input. Read-only.
- **List open promises** (`search.radmail_mcp_list_commitments.get`): List the open promises you owe in the sample inbox (the full product also tracks promises owed to you), with who, by when, and whether each is overdue. Takes no input. Read-only.
- **Search the sample inbox** (`search.radmail_mcp_search.search`): Search the sample inbox by sender, subject or body. Every word in the query must appear in a message. Returns matches most relevant and newest first, each saying where it matched. Read-only.
