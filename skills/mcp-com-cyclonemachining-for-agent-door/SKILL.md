# Cyclone Machining Co. agent door

File a quote request with a prototype and R&D machine shop in Grand Rapids, Michigan.

Hosted MCP server `https://for.cyclonemachining.com/api/rfq`, listed in the official MCP registry as `com.cyclonemachining.for/agent-door`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read the door's schema** (`shopping.agent_door_get_door_schema.get`): Return the door's schema: the fields a quote request takes, what comes back, and the MCP and A2A notes. Reads only; files nothing.
