# BlueTeamJobs

Search open defensive cybersecurity (blue team) jobs and salary data. Read-only, no sign-in.

Hosted MCP server `https://mcp.blueteamjobs.com/mcp`, listed in the official MCP registry as `com.blueteamjobs/jobs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search blue team jobs** (`search.jobs_search_jobs.search`): Search open defensive cybersecurity jobs (SOC, incident response, DFIR, threat hunting, CTI, detection and security engineering) on BlueTeamJobs. Newest first. Each result links to the job page, where the user applies.
- **Latest blue team jobs** (`search.jobs_latest_jobs.get`): Jobs first seen on BlueTeamJobs in the last few days, newest first, optionally for one role.
- **Blue team salary statistics** (`search.jobs_get_salary_stats.get`): Pay percentiles (USD a year) from salaries published in BlueTeamJobs postings over the last 12 months, by role, US state, seniority or work arrangement. Needs at least 3 postings with pay.
- **List blue team roles** (`search.jobs_list_roles.get`): The role categories BlueTeamJobs uses, with open job counts. Use the slugs in other tools.
- **List job locations** (`search.jobs_list_locations.get`): Places with open jobs (countries, US states and cities), most jobs first, plus the remote count.
