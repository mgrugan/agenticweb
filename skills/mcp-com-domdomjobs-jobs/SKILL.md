# DomDom Jobs

Jobs from employers' own pages: robot training, remote nursing, UX, legal, veterans and side work.

Hosted MCP server `https://domdomjobs.com/mcp`, listed in the official MCP registry as `com.domdomjobs/jobs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search DomDom Jobs** (`tools.jobs_search_jobs.search`): Search open jobs on DomDom Jobs: robot training and teleoperation (robots), remote nursing, telehealth and therapy (healthcare), UX research and design (ux), side jobs for evenings and weekends (moonlight), jobs for veterans (veterans), remote legal work (legal), remote finance and accounting work (finance) and sales jobs (sales). Filter names match the boards' own filters. Returns each job's DomDom page (hub_url), the employer's application link, pay as posted, and a browse_url that opens the same filtered list on the board. Newest first, at most two jobs per employer at the top. Every keywor
- **List DomDom Jobs boards** (`tools.jobs_list_boards.get`): The DomDom Jobs boards and the types of work on each (the type values search_jobs takes), with open job counts from the nightly build and their URLs.
