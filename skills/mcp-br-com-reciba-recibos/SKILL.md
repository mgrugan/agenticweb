# Reciba

Receipts, quotes and service orders for Brazil: drafted in chat, issued on Reciba with a QR check.

Hosted MCP server `https://reciba.com.br/mcp`, listed in the official MCP registry as `br.com.reciba/recibos`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List document types** (`tools.recibos_list_document_types.get`): Lists the document types Reciba can draft from a conversation (payment receipt, rent receipt, service quote and service order, for Brazil) and the fields of each one, with the type id that prepare_document takes. Reads nothing about the person. Tax invoices (nota fiscal) and health-service receipts for income tax are not available here. The declaração de residência, declaração de união estável and declaração de renda (a personal statement of income, not a tax return) and the recibo de salário are made by the person directly on reciba.com.br, not through this connector.
