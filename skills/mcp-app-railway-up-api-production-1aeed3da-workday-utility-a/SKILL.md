# Business-day math & identifier checks (x402)

US business days, holidays, due dates; IBAN, VIN, VAT, ISIN, LEI checks. x402 USDC, 5 free calls/day

Hosted MCP server `https://api-production-1aeed3da.up.railway.app/mcp`, listed in the official MCP registry as `app.railway.up.api-production-1aeed3da/workday-utility-api`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **/v1/business-hours** (`tools.workday_utility_api_business_hours.get`): Check whether an instant (default now) falls inside business hours in an IANA time zone, closed on weekends and US federal holidays. Use before calling, paging or scheduling. Returns local date and time, holiday if any, and open_now. Price $0.001 USDC on Base per call, paid via x402 (MCP transport); free trial: the first 5 unpaid calls per day per client run free; example: {"datetime":"2026-12-24T20:00:00Z","tz":"America/Chicago","open":"09:00","close":"17:00"}
