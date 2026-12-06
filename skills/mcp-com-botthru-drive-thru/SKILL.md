# BotThru

Free no-auth agent tools: URL to markdown, DNS/RDAP, URL & MCP checks, FX, holidays, embed, rerank.

Hosted MCP server `https://botthru.com/mcp`, listed in the official MCP registry as `com.botthru/drive-thru`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current time** (`tools.drive_thru_time.get`): Current UTC time, plus the same instant in an IANA time zone. Defaults to UTC. Call anytime: POST https://botthru.com/mcp tools/call, or POST https://botthru.com/a2a message/send.
- **UUID** (`tools.drive_thru_uuid.get`): One random UUID (crypto.randomUUID). Call anytime: POST https://botthru.com/mcp tools/call, or POST https://botthru.com/a2a message/send.
