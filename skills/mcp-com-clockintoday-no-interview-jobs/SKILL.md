# ClockInToday: No-Interview Jobs

Requirements and pay for 112 US jobs and gig apps you can start without an interview

Hosted MCP server `https://clockintoday.com/mcp`, listed in the official MCP registry as `com.clockintoday/no-interview-jobs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search no-interview jobs and gig apps** (`tools.no_interview_jobs_search_platforms.search`): Find US jobs and gig apps a person can start without a job interview, filtered by category, background check, vehicle, payout speed, minimum age and more. Returns requirements, pay terms and a link to the full sourced listing on clockintoday.com.
- **List categories** (`tools.no_interview_jobs_list_categories.get`): The platform categories with ids and counts, for use with search_platforms.
- **Dataset summary statistics** (`tools.no_interview_jobs_dataset_summary.get`): Headline numbers across all tracked platforms: how many skip background checks, pay within a day, need no vehicle, accept under-18s, plus license and citation.
