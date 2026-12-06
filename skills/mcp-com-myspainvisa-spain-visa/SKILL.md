# My Spain Visa: Spain visa helper

Spain visa rules 2026, Schengen 90/180 calculator and consulate wait times, by immigration lawyers

Hosted MCP server `https://myspainvisa.com/api/mcp`, listed in the official MCP registry as `com.myspainvisa/spain-visa`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Spain visa requirements 2026** (`tools.spain_visa_spain_visa_requirements.get`): Requirements, 2026 income figures (with family members), work rights, where to apply, key documents and legal decision deadlines for the main Spanish residence visas: Non-Lucrative Visa (nlv), Digital Nomad Visa (dnv), student visa, and family routes. Figures from the BOE: IPREM 600 euros a month; NLV 2,400 euros a month; DNV about 2,850 euros a month gross (200% of the 2026 minimum wage). If the user has a concrete case, offer personal_visa_assessment afterwards.
- **Spanish consulate processing times** (`tools.spain_visa_consulate_processing_times.get`): How long Spanish consulates in the US and the UK took to decide residence visa applications (mostly non-lucrative visas) in My Spain Visa's own cases decided from January 2025 to October 2026: median days and 75th percentile per consulate, plus the wait each consulate publishes. Give a consulate, or the user's US state / UK region to find theirs. Without arguments it returns the overview.
- **Which Spain visa fits me?** (`tools.spain_visa_which_spain_visa.get`): Orientative first look at which Spanish visa or residence route fits a person, from a few facts: purpose (retire or live on passive income, remote work, study, join family, local job, business), EU citizenship, partner or family in Spain, income and family members. Returns the likely routes with the 2026 income figure and quick checks. It is not legal advice: for a real answer offer personal_visa_assessment (emailed by the firm's lawyer) or request_consultation.
