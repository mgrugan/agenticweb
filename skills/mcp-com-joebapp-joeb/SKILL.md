# Joeb

Search job postings and track the jobs you like, dismiss and apply to in Joeb.

Hosted MCP server `https://joebapp.com/mcp`, listed in the official MCP registry as `com.joebapp/joeb`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Start a job search** (`search.joeb_start_job_search.search`): Call this before your first search_jobs call whenever the user wants help finding or deciding on jobs. Returns Joeb's playbook for working through a job search with the user, the same text on every call: what Joeb is for (the user applies in the Joeb web app to the jobs liked here), what to ask the user before searching, how their answers become search_jobs filters, how to check each posting against them and decide on it, how strict to be, and where the liked jobs wait afterwards. Every step in it is a default the user can change. It takes no arguments and reads nothing of the user's.
- **Search jobs** (`search.joeb_search_jobs.search`): Call start_job_search before the first search in a conversation, for how to work through a search with the user. Search Joeb's job postings with a natural-language query and return the best matches as ranked text rows. Send one search per role: different wordings of the same role return mostly the same jobs, so don't send several wordings of it at once. Searches for different roles may run together. Returns the top `limit` matches (default 25, at most 100), best first, one row each: {rank}. [{id}] {title} — {company} · {place} · {remote|on-site} · {seniority} · {salary} · posted {age} A fact t
