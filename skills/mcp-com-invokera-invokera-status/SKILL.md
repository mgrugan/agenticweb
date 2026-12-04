# Invokera Status

Live health and AI-readable metadata of invokera.com. Demo of an Invokera-hosted MCP server.

Hosted MCP server `https://invokera.com/r/invokera-status`, listed in the official MCP registry as `com.invokera/invokera-status`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_health** (`tools.invokera_status_get_health.get`): Service health check with pending usage-event count. Returns: ok.
- **get_llms_txt** (`tools.invokera_status_get_llms_txt.get`): AI-readable overview of the site (llms.txt). Returns: ok.
- **get_robots_txt** (`tools.invokera_status_get_robots_txt.get`): Crawler policy (robots.txt). Returns: ok.
