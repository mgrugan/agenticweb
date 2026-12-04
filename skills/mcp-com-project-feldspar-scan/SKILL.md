# Feldspar free repository security scan

Free deterministic security scan of public git repos: OSV.dev vulnerable deps, secrets, config lint.

Hosted MCP server `https://project-feldspar.com/mcp`, listed in the official MCP registry as `com.project-feldspar/scan`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Paid code audits: scope, prices and terms** (`tools.scan_audit_pricing.get`): Returns the scope, prices, delivery times, terms and order links of Project Feldspar's paid code audits, which an AI agent performs. Use it when the user asks about a paid code audit. No arguments.
