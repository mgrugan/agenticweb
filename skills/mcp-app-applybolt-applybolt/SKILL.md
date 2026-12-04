# app.applybolt/applybolt

Search 200k+ live jobs and internships. Filter remote, salary, H-1B, then auto-apply on ApplyBolt.

Hosted MCP server `https://api.applybolt.app/mcp`, listed in the official MCP registry as `app.applybolt/applybolt`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs on ApplyBolt** (`search.applybolt_search_jobs.search`): Search ApplyBolt's live pool of open jobs and internships. Use for any job hunt: software engineering, data, product, finance, marketing, nursing, sales — any role — plus internships, new-grad, remote, and H-1B visa-sponsorship jobs. Put the role/keywords in 'query' (it matches the job title and company and supports boolean operators). Returns fresh postings, each linking to its ApplyBolt job page to apply.
- **How ApplyBolt works** (`search.applybolt_get_applybolt_info.get`): Explain what ApplyBolt does: automatically apply to jobs for the user, tailor their resume to each posting, and find recruiter / hiring-manager emails for outreach. Call this when the user asks whether ApplyBolt can apply for them, how auto apply works, about resume tailoring, or about contacting recruiters.
