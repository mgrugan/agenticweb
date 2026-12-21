# Blackforge Audit Desk

Passive 22-control external domain security, DMARC/TLS, and NIS2 posture checks. Read-only.

Hosted MCP server `https://audit.blackforgeworks.com/mcp/public`, listed in the official MCP registry as `com.blackforgeworks/audit-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **benchmark_lookup** (`tools.audit_desk_benchmark_lookup.search`): Return live aggregate external NIS2 & ISO 27001 readiness benchmarks (verified domain count, average score, grade distribution, segment summaries). Strictly aggregate and read-only.
