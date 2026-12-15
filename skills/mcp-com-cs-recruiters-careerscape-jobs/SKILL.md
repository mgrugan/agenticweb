# Careerscape Jobs

Search Careerscape's open U.S. jobs, read a job in full, apply, and check on applications.

Hosted MCP server `https://cs-recruiters.com/mcp`, listed in the official MCP registry as `com.cs-recruiters/careerscape-jobs`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Careerscape jobs** (`search.careerscape_jobs_search_jobs.search`): Search the open job listings on Careerscape (cs-recruiters.com), a US staffing and recruiting firm. Filter by keywords, location, field, workplace type, job type, minimum pay and posting date. Returns matching jobs, newest first unless keywords are given, each with its job ID, title, location, pay, field, posting date and a link to the job page on cs-recruiters.com where people apply. Call it with no arguments to list the newest open jobs.
- **List Careerscape job fields** (`search.careerscape_jobs_list_job_fields.get`): List the job fields, workplace types, job types and US states that currently have open Careerscape jobs, with the number of open jobs in each. Useful for choosing filters for search_jobs.
- **Get Careerscape company information** (`search.careerscape_jobs_get_company_info.get`): Get Careerscape's own company profile from cs-recruiters.com. Without a topic it returns the overview and company details. Topics: "employers" (staffing and recruiting services), "industries", "guides" (salary and market guides), "locations", "job_seekers", "partnerships", "advertising".
