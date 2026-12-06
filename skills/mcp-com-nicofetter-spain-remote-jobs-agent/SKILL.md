# Spain remote jobs

Open Spain-employable roles at startups on the public directory, and why each startup is listed.

Hosted MCP server `https://spain-remote-agent.nicofetter.com/mcp`, listed in the official MCP registry as `com.nicofetter/spain-remote-jobs-agent`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open roles at kept startups** (`search.spain_remote_jobs_ag_find_jobs.search`): Open Spain-employable roles from jobs.json. Filter by role (title text), text (title, company, location, or posting text), eligibility class (spain-named, eu-eea, worldwide, contractor), and min_stated_pay when the posting states pay. Roles with no stated pay are left out of a pay filter. When nothing matches, empty.filter names the filter that removed every match.
