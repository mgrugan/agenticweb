# CompanyStatus

Ukrainian companies: status, director, founders, owners and debt records from open registers.

Hosted MCP server `https://companystatus.app/mcp`, listed in the official MCP registry as `app.companystatus/companystatus`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company status: find a company by name** (`tools.companystatus_cs_search.search`): Finds Ukrainian companies by words of the name (full or short, any case, quotes and legal form are optional). Returns up to 10 companies with the ЄДРПОУ code, status, whether there are records in the Register of Debtors, and a link. Companies only: it does not search people or sole proprietors.
- **Company status: check yourself** (`tools.companystatus_cs_self_check.get`): Five steps for a person in Ukraine to see their own enforcement proceedings, debts, tax debt, court decisions and who keeps their personal data: where to look and what document to prepare. Needs no personal data.
- **Company status: sources and limits** (`tools.companystatus_cs_sources.get`): Which open files the service uses, their dates, how many companies are covered and what is not shown.
