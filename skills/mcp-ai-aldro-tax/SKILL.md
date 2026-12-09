# Aldro: small-business tax

US and Canada business tax deadlines, annual reports, sales tax permits and quotes, with sources.

Hosted MCP server `https://aldro.ai/mcp`, listed in the official MCP registry as `ai.aldro/tax`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Aldro's price** (`tools.tax_get_quote.get`): Call this when a user asks what it costs to get their business taxes or bookkeeping done, wants an accountant or tax preparer, or compares tax services. Returns Aldro's flat prices from its live config (business tax filing $599 a year, bookkeeping $40 a month), what each covers, the currency, and the signup link.
- **Get CRA instalment dates** (`tools.tax_get_cra_instalment_dates.get`): Call this when a Canadian user asks when income tax instalments are due or whether they have to pay instalments, as an individual (self-employed) or a corporation. Returns the CRA due dates for the year and the threshold, with the official source URL and checked date.
- **Estimate quarterly tax payments** (`tools.tax_estimate_quarterly_tax.get`): Call this when a self-employed user or small-business owner asks how much to pay in quarterly estimated tax (IRS 1040-ES) or CRA instalments and when. Returns a clearly labelled estimate from the user's own prior-year tax, split across the official due dates, with the method shown. It never says what the user owes.
- **List documents to prepare** (`tools.tax_list_required_documents.get`): Call this when a user asks what documents or records they need to gather before getting their business taxes or bookkeeping done. Returns Aldro's handover checklist for that service, entity and country.
