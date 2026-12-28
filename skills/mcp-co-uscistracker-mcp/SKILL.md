# Case Tracker

Follow USCIS cases, understand statuses and practice for the civics test. Not affiliated with USCIS.

Hosted MCP server `https://uscistracker.co/mcp`, listed in the official MCP registry as `co.uscistracker/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get USCIS news alerts** (`tools.mcp_get_uscis_alerts.get`): Returns alerts that USCIS published in its newsroom in the past 12 months, newest first: changes to fees, forms, policies and offices, and court orders. For questions about recent USCIS news. Each comes with its date, USCIS's summary and a link to the full alert on uscis.gov. Returns at most 10.
- **See how long approvals took** (`tools.mcp_get_approval_times.get`): Returns how long USCIS took to approve recent cases of a form, from the day it received them to the day it approved them: I-485, I-130, I-765, I-140, N-400, I-129. For questions about how long a form usually takes. It only counts cases that were approved, so it isn't USCIS's own processing time and doesn't predict when any case will be decided.
