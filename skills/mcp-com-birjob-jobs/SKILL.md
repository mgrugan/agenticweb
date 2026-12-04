# BirJob

Azerbaijan's job market in one search: jobs from about 90 sites, each listed once, on birjob.com

Hosted MCP server `https://www.birjob.com/mcp`, listed in the official MCP registry as `com.birjob/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs on BirJob** (`search.jobs_search_jobs.search`): Search the open job vacancies of Azerbaijan's job market on BirJob (birjob.com), which gathers about 90 Azerbaijani job sites and employers' career pages into one index, each job listed once; it also lists Uzbekistan, Kazakhstan, Turkey, Georgia and Kyrgyzstan. Use this when the user asks for jobs or vacancies (vakansiya, iş, вакансии) by role, skill, place, employer, pay or date. Returns 10 jobs a page by default (page_size up to 25): title, company, place, work format, employment type, seniority, salary as numbers and currency, dates, a short snippet and each job's birjob.com URL. query is m
- **Find employers on BirJob** (`search.jobs_list_companies.get`): Find employers on BirJob by name, with how many open jobs each has and the URL of its birjob.com company page. Use this when the user names or asks about an employer (şirkət, company, компания), or wants the biggest hirers: without a query it lists the employers with the most open jobs in Azerbaijan. Do not use for the jobs themselves: pass the company's url to search_jobs as company.
