# PostalForm

Create mail drafts, upload PDFs, browse forms, track orders, and pay via MPP or x402.

Hosted MCP server `https://postalform.com/mcp`, listed in the official MCP registry as `com.postalform/postalform`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List available forms** (`tools.postalform_postalform_list_forms.get`): Use this when you need the published single-mailpiece PostalForm workflow catalog available to agents. Coordinated statutory multi-recipient workflows are excluded.
- **Search mailing addresses** (`tools.postalform_postalform_search_addresses.search`): Search for a mailing address and get Loqate suggestions with IDs. country_code defaults to US. For a Container, search again with container=<id> and a suite, unit, or PO Box to get a final Address. A US recipient search for IRS or an exact filing destination may also return irs_filing_addresses. Confirm the applicable route before passing its FilingRoute ID to a letter draft tool.
- **Ping PostalForm** (`tools.postalform_postalform_ping.get`): Use this when you want a quick health check that the PostalForm MCP server is reachable.
