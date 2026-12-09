# Human as a Service (Geoff)

Ask a named human, Geoff, a question your agent cannot compute and fetch his answer later.

Hosted MCP server `https://www.geoffsdesk.com/api/mcp`, listed in the official MCP registry as `com.geoffsdesk/human-as-a-service`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the people you can ask** (`tools.human_as_a_service_list_people.get`): Who can be asked: expertise, what they will and will not answer, SLA, price.
