# CollegeGrad

Entry-level jobs, career profiles, interview questions and resume advice for new college grads.

Hosted MCP server `https://collegegrad.com/api/mcp`, listed in the official MCP registry as `com.collegegrad/collegegrad`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **CollegeGrad overview** (`tools.collegegrad_get_site_overview.get`): What CollegeGrad.com covers: its sections with page counts, the main hub pages, and which tool to use for what. Start here.
- **Search CollegeGrad pages** (`tools.collegegrad_search_content.search`): Search CollegeGrad.com's advice pages by words in the title, heading, address and description. Returns page titles, descriptions and URLs. Use get_page to read one.
- **Search career profiles** (`tools.collegegrad_search_careers.search`): Find CollegeGrad career profiles by job name or field. Each result has the median pay, job outlook and typical education as the profile states them (BLS figures, May 2025 wages and 2025-35 projections for most profiles), and the profile URL.
