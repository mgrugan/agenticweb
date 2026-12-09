# Manpage MCP

Search and read Linux manual pages with version-aware lookup and exact package provenance.

Hosted MCP server `https://manpage.ai/mcp`, listed in the official MCP registry as `ai.manpage/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_targets** (`search.mcp_get_targets.get`): List indexed distribution/release/repository/architecture scopes and counts. Use the returned values verbatim; targets such as CentOS 8, EPEL 9 or Fedora 43 are available only if they have been indexed.
