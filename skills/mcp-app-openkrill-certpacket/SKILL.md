# CertPacket

Helps a small importer get the US safety certificate for a consumer product ready before it ships.

Hosted MCP server `https://certpacket.openkrill.app/mcp`, listed in the official MCP registry as `app.openkrill/certpacket`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the tools on this server** (`shopping.certpacket_index_tools.get`): Search the tools on this server by task or keyword in plain words. Returns the matching tools, best match first, each with its name, title, a one-line summary and its input fields. With no words it lists every tool on this server. Use it when you are not sure which tool here fits a task.
