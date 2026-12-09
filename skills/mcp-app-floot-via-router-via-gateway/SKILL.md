# VIA Router - API comparison and text extraction

API comparison and text extraction for agents. Pay via x402 or eligible prepaid VIA credit.

Hosted MCP server `https://via-router.floot.app/_api/mcp`, listed in the official MCP registry as `app.floot.via-router/via-gateway`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find VIA services** (`developer.via_gateway_via_list_services.get`): Free VIA service discovery. Lists HTTP services and advertised prices; does not run research, charge, sign or purchase.
