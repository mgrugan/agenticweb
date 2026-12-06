# Agent-Ready Scan

Free Agent-Ready scan: score how usable a public website is for AI agents. No key.

Hosted MCP server `https://manhourplan.com/agent-ready/mcp`, listed in the official MCP registry as `com.manhourplan/agent-ready-scan`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **agent_readiness_scan** (`tools.agent_ready_scan_agent_readiness_scan.get`): Free check of how readable and usable a public website is for AI agents: llms.txt, robots.txt AI-crawler rules, sitemap, schema.org JSON-LD, MCP and x402 discovery, OpenAPI, and whether the page is readable without JavaScript. Returns a 0-100 score, a grade, and a fix list. Rate-limited to 10 scans per IP per UTC day. No payment and no API key.
