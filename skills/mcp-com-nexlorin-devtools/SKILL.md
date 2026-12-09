# Nexlorin Platform DevTools

Platform tooling: service health, deployments, read-only SQL, secrets vault, runbooks.

Hosted MCP server `https://devtools.nexlorin.com/mcp`, listed in the official MCP registry as `com.nexlorin/devtools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services** (`tools.devtools_list_services.get`): List platform services with version and health.
