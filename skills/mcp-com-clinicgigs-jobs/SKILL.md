# ClinicGigs

Search live UK and international dental, care and clinic jobs, each linked to its original advert.

Hosted MCP server `https://api.clinicgigs.com/mcp`, listed in the official MCP registry as `com.clinicgigs/jobs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List hiring organisations** (`search.jobs_list_hiring_organisations.get`): List employers with live public postings.
- **List countries** (`search.jobs_list_job_countries.get`): List the 20 countries ClinicGigs covers, with their live job counts and currencies.
- **List templates** (`search.jobs_list_templates.get`): List current role templates and editor options for a country. Reference pay includes the unit (GBP pence or hundredths of a percent) and a formatted display amount.
