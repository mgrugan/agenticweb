# INITE Directory

Businesses that confirmed their own facts at INITE, found by what they do and where.

Hosted MCP server `https://inite.ai/api/mcp/directory`, listed in the official MCP registry as `ai.inite/directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Connect another INITE server** (`search.directory_inite_connect.get`): How to add another INITE MCP server to this client, when the person wants something this one does not do. With no argument, the server beside this one; `for`, the one that does a job; `all: true`, every server. Returns the URL, the Claude Code command and the custom-connector step.
