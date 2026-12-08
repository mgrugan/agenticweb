# LuckPanda Document Tools

Create invoices, quotes, receipts and credit notes with GST or VAT, as prefilled links or PDFs.

Hosted MCP server `https://luckpanda.app/mcp/public`, listed in the official MCP registry as `app.luckpanda/tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List document pages and calculators** (`tools.tools_list_tools.get`): Lists the document pages on luckpanda.app (generators for invoices, quotes, proforma invoices, receipts and credit notes, plus country and trade templates) and its calculator pages, each with its URL. Optional filters: document_type, country, query. Read-only.
- **Find an HSN or SAC code (India GST)** (`tools.tools_find_hsn_code.search`): Searches HSN codes (goods) and SAC codes (services) by product or service words or by code digits, with the official description, the chapter and heading it sits under, and the GST rate where it has been checked against the rate notification (otherwise rate_percent is null: check the notification). Returns the dataset scope with every answer. India only.
