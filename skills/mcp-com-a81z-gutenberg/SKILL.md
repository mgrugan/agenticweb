# Gutenberg by A81Z

Order print from your AI assistant. Live quotes, proof check, checkout. EN/ES/DE/FR.

Hosted MCP server `https://gutenberg.a81z.com/mcp`, listed in the official MCP registry as `com.a81z/gutenberg`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List print products** (`tools.gutenberg_list_products.get`): List printable products with specs. Prices shown are estimates; firm price comes from get_quote (live supplier landed quote). / Lista productos imprimibles con especificaciones. Los precios son estimados; el precio firme viene de get_quote (costo en vivo del proveedor).
- **List my orders (account)** (`tools.gutenberg_list_my_orders.get`): Account tool (orders:read). Disabled fail-closed until OAuth token validation is configured; guest order_status works today. / Herramienta de cuenta (orders:read). Deshabilitada hasta configurar validación OAuth; order_status invitado funciona hoy.
