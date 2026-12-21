# INKFLOW Print Quote (잉크플로우 인쇄 견적)

Read-only print price and ship-date quote lookup for INKFLOW, an online printing service in Korea.

Hosted MCP server `https://inkflow1st.com/mcp`, listed in the official MCP registry as `com.inkflow1st/print-quote`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimated ship date · 출고 예정일 계산** (`shopping.print_quote_estimate_ship_date.get`): Calculates the estimated ship date for a product (book, business card, flyer or diary) and, for books, the printing method, assuming payment is confirmed now. Read-only. It counts business days (excluding Saturdays, Sundays and public holidays) and applies the order cutoff time. The ship date is the day the parcel is sent; the delivery day adds courier transit time. The date is returned in estimatedShipDate. For books, method is optional: without it the standard book schedule is used, and notes lists business days per method. For business cards no date is calculated (estimatedShipDate is null)
