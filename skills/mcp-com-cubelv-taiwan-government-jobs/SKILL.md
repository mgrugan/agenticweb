# Taiwan Government Jobs

Taiwan public-sector jobs and civil service exams: openings, dates, admission rates, past papers.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-government-jobs`, listed in the official MCP registry as `com.cubelv/taiwan-government-jobs`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find government jobs** (`tools.taiwan_government_jo_find_jobs.search`): Finds openings at Taiwan's government agencies, public schools, public hospitals and state-owned companies by county, who can apply, education, kind of work and keywords, with the number of vacancies and the closing date. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-government-jobs/): each call names a method and passes its arguments in args.
- **Find national exams** (`tools.taiwan_government_jo_find_exams.search`): Which of Taiwan's civil service and professional licensing examinations are open for registration now or next, with registration, test and result dates and the last admission rate. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-government-jobs/): each call names a method and passes its arguments in args.
- **Compare exam admission rates** (`tools.taiwan_government_jo_compare_admission_rates.get`): Admission rates, applicants, vacancies and lowest admitted scores of Taiwan's national examinations by job category, level and year. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-government-jobs/): each call names a method and passes its arguments in args.
