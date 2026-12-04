# ANAF e-Factura

Read, check and file a Romanian company's e-invoices and e-Transport declarations with ANAF.

Hosted MCP server `https://mcp.foreverworks.com/anaf-efactura`, listed in the official MCP registry as `com.foreverworks/anaf-efactura`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health** (`tools.anaf_efactura_health.get`): Check that ANAF's public services this server relies on answer: the VAT registry and the invoice validation. This server holds no ANAF credential. Run this before concluding the MCP is broken.
