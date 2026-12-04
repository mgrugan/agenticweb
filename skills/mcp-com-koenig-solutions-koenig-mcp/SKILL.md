# Koenig MCP

Search Koenig Solutions' IT training catalog: courses, exam codes, outlines, vendors, technologies.

Hosted MCP server `https://www.koenig-solutions.com/koenig-mcp`, listed in the official MCP registry as `com.koenig-solutions/koenig-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Koenig courses** (`shopping.koenig_mcp_search_courses.search`): Search Koenig Solutions' live IT training catalog. Accepts a course name, exam or course code (e.g. 'AZ-104', 'DP-600'), technology, vendor or a short topic ('azure devops', 'oracle dba'). Returns the best-matching courses, best first, each with name, code, course page URL, technology, level, vendor and duration. Pass only the subject as keywords: for 'give me details of Azure DevOps' send 'Azure DevOps'. This tool returns a course list, not outlines, prerequisites, prices or schedules; for those, give the user the course url.
