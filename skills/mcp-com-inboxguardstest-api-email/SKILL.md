# InboxGuards Email Check

Check emails before you send, and get a $1 SPF/DKIM/DMARC fix plan for your domain. Pay per call.

Hosted MCP server `https://api.inboxguardstest.com/mcp`, listed in the official MCP registry as `com.inboxguardstest.api/email`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prices (free)** (`tools.email_pricing.get`): Free. Return the price of check_email_address (and of the HTTP-only email test report), the payment network (Base) and the receiving address. No input, no network request, no payment.
