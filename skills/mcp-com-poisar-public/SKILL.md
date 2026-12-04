# Poisar

Read-only public metadata server for Poisar discovery.

Hosted MCP server `https://poisar.com/api/mcp`, listed in the official MCP registry as `com.poisar/public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Public overview** (`tools.public_poisar_get_public_overview.get`): Return the public overview, discovery links, and protected-route boundaries for Poisar.
- **Agent readiness links** (`tools.public_poisar_get_agent_readiness_l.get`): Return canonical public agent-readiness discovery links for Poisar.
- **Get support and privacy details** (`tools.public_poisar_get_support.get`): Return the public support workflow, privacy limits, and central protocol issue-directory details for Poisar.
