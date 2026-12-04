# Moltline Dropship Economics

Margin, lead time, SKU mapping and price-ladder maths for dropshipping. 4 of 6 free.

Hosted MCP server `https://mcp.moltlinestudio.com/dropship`, listed in the official MCP registry as `com.moltlinestudio/dropship`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lead Time** (`shopping.dropship_lead_time.get`): Turn supplier and transit times into a date you can promise. FREE. Adds a buffer, because the number a supplier quotes is their best case and the date you publish is a commitment. Typical input {"supplier_days": 3, "transit_days": 12, "order_date": "2026-08-20"} returns {"total_days": 17, "delivery_date": "2026-09-06", "promise_date": "2026-09-09", "advice": "..."}. Use when writing a shipping policy or answering "when will it arrive". Not for what the shipping costs: that is the shipping server. Errors: on invalid, missing, or malformed input this tool never raises a protocol error; it return
