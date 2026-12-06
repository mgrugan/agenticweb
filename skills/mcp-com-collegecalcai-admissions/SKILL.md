# CollegeCalcAI

Admission chances at 1,100+ U.S. colleges, college list scoring, and federal admissions data.

Hosted MCP server `https://collegecalcai.com/mcp`, listed in the official MCP registry as `com.collegecalcai/admissions`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search U.S. colleges** (`data.admissions_search_colleges.search`): Find U.S. colleges by name, state, public/private, and acceptance-rate range. Give a SAT score to rank schools by how close the student sits to each school's 75th percentile. Returns names to pass to the estimate tools.
