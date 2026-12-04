# Normbeleg – EU e-invoices: XRechnung, ZUGFeRD, RO e-Factura

EU e-invoices: validate XRechnung, ZUGFeRD/Factur-X and RO e-Factura, convert data, national rules

Hosted MCP server `https://normbeleg.ppftec.com/mcp`, listed in the official MCP registry as `com.ppftec/normbeleg`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List supported formats** (`data.normbeleg_list_supported_formats.get`): Lists the e-invoice formats this server can check or create: XRechnung, ZUGFeRD/Factur-X, EN 16931, Romanian e-Factura (CIUS-RO) and Polish KSeF FA(3), with the validators and rule-set versions used and the input size limits. Fits questions about supported formats, versions and limits. Does not check a file (validate_einvoice does).
