# Nectar Jobs

Search 3M+ live job postings: salaries, filters, similar roles and CV matching. Free, no account.

Hosted MCP server `https://nectarjobs.com/mcp`, listed in the official MCP registry as `com.nectarjobs/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search jobs** (`search.jobs_search_jobs.search`): Search live job postings: use when the user asks what jobs are open for a role, a place, a salary or a skill. Each job carries ``url``, its page on Nectar Jobs, where the person applies. Args: query: keyword or natural-language query. Words that name an occupation ("manager", "software engineer") are matched against the TITLE; other words match the whole document (title, company, description), so a generic word's ``total`` overcounts — to compare role-type volumes, use aggregate_jobs instead. location: city or country substring over the posting's location text (matches broadly: "New York" incl
- **Match jobs to a CV** (`search.jobs_recommend_jobs.get`): Rank jobs by how well they match a résumé or free-text description of what the candidate wants. Returns the best-matching jobs first. ``country`` (ISO-2, e.g. GB) or ``location`` (a city or region) is REQUIRED — ask the seeker where they can work rather than guessing. Semantic ranking over every country returns the nearest postings on earth, most of which the person cannot take. ``resume_text``: only about the first 400 words shape the ranking; anything after them is not read. For a longer CV, send what defines the person's next role first: the role they want, their headline, their recent role
- **Index coverage** (`search.jobs_get_stats.get`): Return corpus-wide coverage: total jobs, counts by source, and top companies. For the same numbers on a filtered slice (a location, a company, a query), use aggregate_jobs.
