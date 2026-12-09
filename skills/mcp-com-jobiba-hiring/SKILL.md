# Jobiba Hiring: Post Jobs, Screen Applicants & Source Talent

Post jobs, screen applicants, move stages and source talent from your Jobiba employer account.

Hosted MCP server `https://jobiba.com/mcp/hiring`, listed in the official MCP registry as `com.jobiba/hiring`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Jobiba jobs** (`tools.hiring_search_jobs.search`): Search active Jobiba vacancies by role or skill keywords, location, work mode, employment type, experience level and salary range (a salary range needs a currency and pay period). Returns job cards with title, company, location, published pay, skills, a description excerpt and URLs, with paging.
- **Get Jobiba job details** (`tools.hiring_get_job.get`): Retrieve one active Jobiba vacancy by jobId or slug: sanitized full description, published salary, skills, location and canonical URL. Inactive or expired postings are not returned.
- **Analyze salary** (`tools.hiring_salary_analysis.get`): Basic salary range from matching active Jobiba jobs. salary_research returns a fuller view (percentiles, trend, experience curve, skill premiums, cities). Not financial advice.
- **Salary calculator** (`tools.hiring_salary_calculator.get`): India pay calculators. mode 'ctc_to_in_hand' (needs annualCtc in INR) estimates monthly take-home with PF, gratuity and tax. mode 'hike' (needs currentSalary plus newSalary or hikePercent) shows the raise, real raise after inflation.
- **See Jobiba plans & pricing** (`tools.hiring_get_membership_plans.get`): Public plan and pricing information. Jobiba has no paid candidate plan (candidate tools are free); employer plans (Free, Starter, Growth, Enterprise) list prices, limits and features. No payment is taken by this tool.
