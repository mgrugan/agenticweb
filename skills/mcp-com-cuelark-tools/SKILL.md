# Cuelark Tools

Exact tools for agents: US tax, routing/EIN checks, business days, JSON, links, packages, citations.

Hosted MCP server `https://tools.cuelark.com/mcp`, listed in the official MCP registry as `com.cuelark/tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Time: current time, time zone conversion, Unix timestamps** (`tools.tools_time.get`): Current time anywhere (with DST state and next clock change), convert a wall-clock time between zones, or convert Unix timestamps to and from dates. Accepts IANA zones or common names (ET, PT, UTC, London, IST).
