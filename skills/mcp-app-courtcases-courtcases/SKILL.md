# CourtCases

Ukrainian administrative courts: requests to authorities, deadlines, court, fee and lawsuit drafts.

Hosted MCP server `https://courtcases.app/mcp`, listed in the official MCP registry as `app.courtcases/courtcases`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Court cases: what the service covers** (`tools.courtcases_cc_topics.get`): Lists the 13 topics and 56 subjects of disputes with Ukrainian public authorities the service prepares documents for (complaint, lawsuit, statement of defence), with a short description of each, plus motions, appeal and cassation. Service in Ukrainian, Ukrainian administrative courts only. Read-only, no personal data. Start here.
- **Court cases: qualify the situation** (`tools.courtcases_cc_qualify.get`): For a subject from cc_topics returns which documents are possible now (complaint to a higher authority and/or lawsuit), the violations the user can choose from, arguments the Supreme Court has rejected, and the deadlines (last day, days left, whether a motion to renew the term is needed) with the legal basis.
- **Court cases: evidence plan** (`tools.courtcases_cc_evidence.get`): Evidence for the chosen violations: what each document proves and where and how to get it (registry extracts, the authority's documents, certificates).
- **Court cases: Supreme Court practice** (`tools.courtcases_cc_practice.get`): Supreme Court positions for the subject (or one violation) that the service has checked against the full text in the Unified State Register of Court Decisions: case number, date, the thesis and a link to the register.
