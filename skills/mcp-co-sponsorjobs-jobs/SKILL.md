# SponsorJobs

UK jobs at licensed visa sponsors, sponsor licence checks and Skilled Worker salary rules.

Hosted MCP server `https://sponsorjobs.co/mcp`, listed in the official MCP registry as `co.sponsorjobs/jobs`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find jobs at UK visa sponsors** (`tools.jobs_find_jobs.search`): Search live UK jobs at employers on the Home Office register of licensed sponsors. Each job carries a visa label (e.g. "Sponsorship offered" when the advert itself offers it, "Sponsorable" when skill level and pay meet the Skilled Worker rules, "In-UK only"). Adverts that refuse sponsorship are already left out. Returns 25 jobs per page with links to each job page; the user sees them as a card carousel. Call get_job only when the user asks about one particular job from these results.
- **Employers newly listed as visa sponsors** (`tools.jobs_new_sponsors.get`): Employers newly listed on the Home Office register of licensed sponsors in the last few days, with town, industry and live jobs. Optionally filter by town or industry words.
