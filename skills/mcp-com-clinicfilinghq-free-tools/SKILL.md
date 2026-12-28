# Clinic Filing HQ Free Tools

Free read-only Texas clinic license and CLIA date lookups, TX/FL/AZ filing checklists and reminders.

Hosted MCP server `https://mcp.clinicfilinghq.com/`, listed in the official MCP registry as `com.clinicfilinghq/free-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **lookup_renewal** (`tools.free_tools_lookup_renewal.search`): Look up a Texas clinic's public TDLR laser-hair facility certificate and CLIA certificate expiry dates. Exact certificate number, or exact business name plus exact city. Returns at most one record per file, never a list. Business registry data only; never enter patient or personal information. Not legal or medical advice.
- **filings_checklist** (`tools.free_tools_filings_checklist.get`): List recurring state and federal paperwork commonly tracked for med spas, laser and IV clinics in TX, FL or AZ, based on the services offered. General information with sources; not legal or medical advice.
- **list_sources** (`tools.free_tools_list_sources.get`): List the public data sources and their as-of dates used by these tools.
