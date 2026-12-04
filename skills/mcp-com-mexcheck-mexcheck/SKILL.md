# MexCheck

Mexican RFC/SAT 69-B, CFDI, CURP (RENAPO) and INE checks against the official registries.

Hosted MCP server `https://mexcheck.com/mcp`, listed in the official MCP registry as `com.mexcheck/mexcheck`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the documentation pages** (`tools.mexcheck_list_docs.get`): Lists the API documentation pages, grouped by product: general (quickstart, authentication, errors, pricing, webhooks), rfc, cfdi, curp, ine, geo, cfe, and cedula. Free, and works without logging in.
