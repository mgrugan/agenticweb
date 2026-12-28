# Promise Date: PO Acknowledgment Deadline

When a supplier's PO acknowledgment was due, from 20 published rules with sources.

Hosted MCP server `https://promisedate.feraldaemon.com/mcp`, listed in the official MCP registry as `com.feraldaemon.promisedate/po-ack-deadline`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the published PO acknowledgment rules** (`tools.po_ack_deadline_list_ack_rules.get`): List the 20 published rules on how long a supplier has to acknowledge a purchase order: the company, the time allowed, the sentence quoted from the company's own document with its source link, and what that document says happens if the supplier does not answer in time. Shortest time first. Optionally filter by company name or by the most days allowed.
