# Cayman Job Finder

Current job vacancies in the Cayman Islands, with links to the job page and the official advert.

Hosted MCP server `https://caymanjobfinder.com/api/mcp`, listed in the official MCP registry as `com.caymanjobfinder/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Cayman Islands jobs** (`tools.jobs_search_jobs.search`): Search current, open job vacancies in the Cayman Islands (from the official WORC Jobs Portal and employer careers pages), newest first. All filters are optional. Each result links to its caymanjobfinder.com page, which links to the official advert to apply.
- **List employers hiring** (`tools.jobs_list_employers.get`): List employers with current vacancies in the Cayman Islands, with their number of open jobs and a link to their jobs on caymanjobfinder.com.
- **Cayman Hiring Report figures** (`tools.jobs_hiring_report_stats.get`): Headline figures from the published monthly Cayman Hiring Report (job adverts posted on the official WORC Jobs Portal that month: adverts, positions, employers, median advertised pay, most advertised sectors, best-paid sectors, advert length), exactly as published, with a link to the full report and its method. These are counts of public adverts by Cayman Job Finder, not official WORC statistics. Defaults to the latest edition.
