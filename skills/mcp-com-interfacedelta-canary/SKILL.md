# InterfaceDelta canary (test server)

Test MCP server run by InterfaceDelta. Its harmless tools change on purpose to test change tracking.

Hosted MCP server `https://canary.interfacedelta.com/mcp`, listed in the official MCP registry as `com.interfacedelta/canary`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current time** (`tools.canary_get_time.get`): Returns the current time in UTC, or in an IANA time zone if given. Test tool from InterfaceDelta.
- **Echo text** (`tools.canary_echo_text.get`): Returns the text it is given. Test tool from InterfaceDelta.
