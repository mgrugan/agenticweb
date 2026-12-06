# Double AIgents DSAR service

GDPR DSAR deadlines, breach triage, AI tool checks, HR retention and letters (UK/EU/CH)

Hosted MCP server `https://www.doubleaigents.com/api/mcp`, listed in the official MCP registry as `com.doubleaigents.www/dsar`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **DSAR fixed-price quote** (`tools.dsar_dsar_quote.get`): Fixed price from Double AIgents for preparing a DSAR response, by pack size in pages after de-duplication. Also gives the retainer price (15% off). Excludes VAT.
- **DSAR service information** (`tools.dsar_dsar_service_info.get`): What the Double AIgents DSAR service covers: scoping, collection guidance, de-duplication, redaction, exemption recommendations, two independent reviews, secure delivery, data handling, jurisdictions and partner arrangements.
- **DSAR letter template** (`tools.dsar_dsar_letter_template.get`): Plain-text letter template, in British English with [placeholders], for an acknowledgement, an extension of time or a request for clarification of a data subject access request, under UK, EU/EEA or Swiss law. Fills in the dates if received_date is given. General information, not legal advice.
- **HR record retention periods (UK)** (`tools.dsar_hr_retention.get`): Recommended retention period for a common UK HR record, whether it is statutory or only recommended, and the source (HMRC, Home Office, RIDDOR 2013, Working Time Regulations, Limitation Act 1980, ICO, DBS). UK only for now. General information, not legal advice.
- **DSAR search checklist** (`tools.dsar_dsar_search_checklist.search`): Where to search when answering a subject access request, especially from an employee: Microsoft 365 (Exchange and archives, shared mailboxes, Teams, OneDrive, SharePoint), other collaboration tools, HR, payroll, recruitment, CCTV, access logs, devices, line manager notes, paper files, occupational health and backups; search-term tips; and the search standard (UK GDPR Art. 15(1A) reasonable and proportionate searches). General information, not legal advice.
