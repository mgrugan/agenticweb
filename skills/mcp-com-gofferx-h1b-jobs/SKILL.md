# GofferX: H-1B sponsorship and job search data

Look up U.S. employers' H-1B filings (DOL LCA data) and open new grad and intern roles.

Hosted MCP server `https://gofferx.com/mcp`, listed in the official MCP registry as `com.gofferx/h1b-jobs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List open internships or new grad roles with their visa line** (`search.h1b_jobs_list_open_roles.get`): Open U.S. internship or new grad roles from employers' own career sites, newest first (up to 15). Each role includes what the posting itself says about visa sponsorship (yes / no / mention) and the employer's H-1B filing count when the posting is silent. Omit field to get the number of open roles per field.
- **Visa Disclosure Index** (`search.h1b_jobs_visa_disclosure_index.get`): How many open U.S. internship and new grad postings say they sponsor visas, say they do not, or say nothing, overall and by field, with how many silent postings are at employers that have filed H-1B applications before.
