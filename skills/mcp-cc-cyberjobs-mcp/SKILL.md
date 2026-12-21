# CyberJobs.cc

US, UK & EU cybersecurity jobs, stated pay, cleared roles & hourly AI red-teaming (3,769 live).

Hosted MCP server `https://cyberjobs.cc/api/mcp`, listed in the official MCP registry as `cc.cyberjobs/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cybersecurity jobs** (`tools.mcp_search_cybersecurity_jobs.search`): Search open cybersecurity roles (SOC and incident response, security engineering, cloud security, application security, identity and access, penetration testing and red team, threat intelligence, GRC and compliance, security architecture and consulting and security leadership) read from the hiring systems of 867 employers. Returns each role's title, employer, specialty, stated salary, where it hires and a link to the role. Every filter is optional.
- **Cybersecurity salaries by specialty** (`tools.mcp_get_cybersecurity_salaries.get`): The yearly salaries open security postings state today, per specialty: the middle salary and the typical band, with how many stated ranges and employers each figure rests on. A specialty is included once at least three employers state ranges for it.
- **Cybersecurity job market** (`tools.mcp_get_cybersecurity_job_market.get`): How many security roles are open today, how many first appeared in the last 7 days, and the open roles per specialty and per employer (with each employer's slug for search_cybersecurity_jobs). Can be limited to the roles open to applicants in one country.
