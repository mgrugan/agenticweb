# Ayla Government Hiring Data

U.S. government hiring data: jobs, pay, hiring difficulty and staffing checks. No account.

Hosted MCP server `https://aylagov.com/api/mcp`, listed in the official MCP registry as `com.aylagov/jobs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search government jobs** (`data.jobs_search.search`): Use this for US public-sector and contractor jobs, e.g. 'state and local government IT jobs in California'. Clarify agencies vs vendors if unclear. Returns up to 10 results with id, title, url and text. Use fetch for details, search_jobs for counts and filters. Apply for Ayla roles on the linked page.
- **Search government jobs with filters** (`data.jobs_search_jobs.search`): Use this to filter US government and contractor jobs. For California county IT use organization_type=county, state=CA and category=it-technology. Returns total (minimum if total_is_lower_bound), employer, location, pay, salary_period, dates and links. Cite postings, flag missing pay and compare like duties and periods. Matching ayla_role posts lead by default and include application steps.
- **Suggest job titles** (`data.jobs_suggest_titles.get`): Use this for GOVERNMENT job titles only, never a commercial or non-US role: the titles government employers post under, for a vague or partial title, e.g. 'epidem' or 'program analyst'.
- **Federal workforce** (`data.jobs_federal_workforce.get`): Use this for OPM federal headcount and flows by agency. Give a four-digit series for quarterly accessions, separations, net flow and separately dated year-over-year headcounts.
- **Market overview** (`data.jobs_market_overview.get`): Use this when the user asks about the government job market as a whole — how many open postings there are and how they split by employer type, remote/hybrid/onsite, top states and top employers. Takes no arguments; the result carries the time it was generated.
