# SpotProof invoice and order check

Check an invoice or PO against agreed prices, exact dollars off. Free to try, no key. TV logs too.

Hosted MCP server `https://spotproof-production.up.railway.app/mcp`, listed in the official MCP registry as `app.spotproof/invoice-check`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Political ad spending at a TV station** (`tools.invoice_check_political_ad_spend.get`): Who is spending on political TV ads at a station, with the dollars. Read from the station's own FCC public-file invoices and orders (the FCC posts the PDFs, not the numbers). Per advertiser: spots that ran and dollars billed, dollars booked on contracts, first and last air date, and a link to each source PDF. Free to try: the biggest advertiser at a station. The full list and every document need an agent key.
