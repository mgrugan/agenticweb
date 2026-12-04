# QorpIQ: Indian company and director data (MCA)

Indian company and director lookups from the MCA registry: CIN, LLPIN, DIN, MCA status, new firms.

Hosted MCP server `https://mcp.qorpiq.com/mcp`, listed in the official MCP registry as `com.qorpiq/mca`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Indian companies by name** (`data.mca_search_companies.search`): Resolve a company or LLP name to identifiers. Returns up to 10 candidates with CIN/LLPIN, status and state. Follow with lookup_company for the full record.
- **Is the MCA portal down?** (`data.mca_mca_status.get`): Live availability of the Ministry of Corporate Affairs (MCA21 V3) company and director services, measured from QorpIQ's own traffic: state, uptime and last incident. Use for "is MCA down", "MCA site not working".
- **Newly incorporated companies (7-day delayed sample)** (`data.mca_recent_incorporations_sample.get`): A sample of companies and LLPs incorporated in India on the most recent day QorpIQ publishes openly, which is one week behind the registry. Optional state filter. Names, identifiers, state and sector only. Same-day data is a paid feed.
- **What else can QorpIQ verify (paid API)** (`data.mca_list_paid_checks.get`): Lists the paid KYB checks available with an API key: PAN match, DIN status, signatory, charges, control network, filing health, auditor, turnover, adjudication, due-diligence report. Use when the user needs something this free server does not return.
