# Receipt Maker

Make a receipt from a template and download it as PDF, PNG or JPEG.

Hosted MCP server `https://byondr.co/receipt-maker/mcp`, listed in the official MCP registry as `co.byondr/receipt-maker`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List receipt templates** (`tools.receipt_maker_list_templates.get`): List the receipt templates make_receipt can use, each with its slug, name, category and kind (brand or generic). Filter by category, kind or a query on the name or slug. Call this first to get a slug. Free. Make receipts only for lawful purposes, such as replacing a lost receipt, bookkeeping, testing or design mockups. Using a receipt to deceive anyone, including for refunds, expense claims or proof of purchase, is prohibited.
