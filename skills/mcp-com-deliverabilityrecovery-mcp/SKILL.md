# Deliverability Recovery DNS & SMTP MCP

Inspect SPF/DKIM/DMARC records, Gmail 550 5.7.26 / M365 550 5.7.1 fixes, and audit pricing.

Hosted MCP server `https://deliverabilityrecovery.com/mcp`, listed in the official MCP registry as `com.deliverabilityrecovery/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check 5,000+ Bulk Sender Compliance** (`tools.mcp_check_bulk_sender_compliance.get`): Evaluates a sender profile against Gmail, Yahoo, and Microsoft 5,000+/day bulk sender requirements (SPF, DKIM, DMARC alignment, RFC 8058 one-click unsubscribe, and 0.10%/0.30% Postmaster spam rate thresholds).
