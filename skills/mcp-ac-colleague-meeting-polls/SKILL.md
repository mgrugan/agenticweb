# Colleague Meeting Polls

Create meeting polls, compare time zones, and share voting links. No account needed to start.

Hosted MCP server `https://colleague.ac/polls/mcp`, listed in the official MCP registry as `ac.colleague/meeting-polls`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prepare a poll** (`tools.meeting_polls_polls_prepare_creation.get`): Generate a private requestKey before creating or duplicating one poll. Keep it and reuse it for retries; do not invent a key or share it with attendees. This does not create a poll.
