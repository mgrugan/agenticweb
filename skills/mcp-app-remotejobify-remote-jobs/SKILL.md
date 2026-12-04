# Remotejobify

Search remote jobs by the country you live in, each with the line that proves you can apply.

Hosted MCP server `https://remotejobify.app/mcp`, listed in the official MCP registry as `app.remotejobify/remote-jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search remote jobs** (`search.remote_jobs_search_jobs.search`): Search open remote jobs on Remotejobify by where the person lives. Each job comes with who can apply, the line from the listing that proves it, pay when listed, and a link. Pass country whenever you know where they live: most remote jobs are only open to some countries. Without it you get jobs open worldwide.
- **Search** (`search.remote_jobs_search.search`): Search Remotejobify’s open remote jobs. Put the country the person lives in into the query ("customer support jobs in the Philippines"): most remote jobs are only open to some countries. Returns ids for fetch.
