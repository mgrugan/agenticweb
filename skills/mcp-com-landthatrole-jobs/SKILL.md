# LANDTHATROLE Jobs

Search open tech jobs in the US and Canada, straight from employers' own hiring systems.

Hosted MCP server `https://mcp.landthatrole.com/mcp`, listed in the official MCP registry as `com.landthatrole/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tech jobs** (`search.jobs_search_jobs.search`): Search open tech jobs in the United States and Canada, taken from employers' own hiring systems. Returns the newest matches with title, company, location, work mode, salary when the employer lists it, the job's page and the employer's apply link. Set visa_sponsorship to true to see only jobs where the posting says the employer sponsors work visas (H-1B, TN, LMIA and similar) or the employer has a public record of it (USCIS H-1B approvals, Canadian tech LMIAs). Each result says which; a record means the employer has sponsored before, not that this job will, so say that to the person. Use list_j
- **List role categories and locations** (`search.jobs_list_job_categories.get`): The role slugs search_jobs accepts (39 fields such as software-engineering, ai-machine-learning, cybersecurity, hardware-semiconductors, plus single roles such as frontend-developer) and the cities and regions with their own job pages.
