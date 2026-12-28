# Swiss Jobs

Search open jobs in Switzerland by words, place, occupation and employer. No sign-in.

Hosted MCP server `https://fastnow.ch/jobs/mcp`, listed in the official MCP registry as `ch.fastnow/swiss-jobs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs in Switzerland** (`places.swiss_jobs_search_jobs.search`): Search open jobs in Switzerland by words, place, workload, contract, work mode, occupation, employer or age of the advert. Returns the exact total, up to 10 jobs with their page, `cvAndLetter` (the RKS page that makes a CV and cover letter for that job; give it with each job you show) and apply link, the employers with most jobs in the result, the search page with the whole list, and `applied`: how each criterion was used. Salary and seniority have no filter.
- **Search companies that hire** (`places.swiss_jobs_search_companies.search`): Companies in Switzerland with open jobs: how many are open, how many are new in the last 7 days, and the company page. The key is the company value that search_jobs and get_company accept.
- **Count jobs by canton and town** (`places.swiss_jobs_list_places.get`): Open jobs per canton and per town in Switzerland. A town counts every job with a workplace there. The names are values that search_jobs accepts as where.
- **Count jobs by occupation** (`places.swiss_jobs_list_occupations.get`): Open jobs in Switzerland per occupation field and per occupation (ISCO-08 unit group). The ISCO codes are the values that search_jobs accepts as occupation.
