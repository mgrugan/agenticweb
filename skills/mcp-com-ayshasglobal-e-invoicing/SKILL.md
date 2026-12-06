# UAE and Saudi e-invoicing checker

Check invoices for UAE and Saudi e-invoicing rules and find UAE accredited e-invoicing providers.

Hosted MCP server `https://ayshasglobal.com/mcp`, listed in the official MCP registry as `com.ayshasglobal/e-invoicing`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find UAE e-invoicing providers** (`search.e_invoicing_find_uae_providers.search`): Search the 91 UAE Ministry of Finance accredited e-invoicing service providers by name, website or type (accounting software, advisory firm, platform, cloud). Returns name, website, accreditation number and type.
- **Get e-invoicing facts** (`search.e_invoicing_get_e_invoicing_facts.get`): Current UAE, Saudi and Oman e-invoicing facts with sources: deadlines by business size, scope, fines under Cabinet Decision No. 173 of 2026, mandatory fields, Saudi Wave 25.
