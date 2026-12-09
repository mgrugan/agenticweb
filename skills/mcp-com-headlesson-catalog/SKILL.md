# headlesson

Find and compare headless apps (CLI, MCP, API) for agents, with sources, lessons and changes.

Hosted MCP server `https://mcp.headlesson.com/mcp`, listed in the official MCP registry as `com.headlesson/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get tried steps, test results and pitfalls** (`search.catalog_headlesson_get.get`): Get one record by an ID from headlesson_search: an app, usecase, feature, concept or change. For an app, sections ["lesson","gotchas"] return the install, check and first-task steps with the recorded test result (a dated observation by the headlesson operator) and known failure conditions; "relations" lists alternatives and what it wraps or depends on; "axes" returns every compared fact. Without sections you get the description, interfaces and six main axes. Each fact carries its source and check date; private sources appear as labels, not links. Official MCP Registry listing IDs are fetched l
- **Changes in agent tools since a date** (`search.catalog_headlesson_whats_new.get`): List dated changes in agent tools and standards (new tools, renames, deprecations, breaking changes, new standards) since a date, optionally by kind or affected record. Useful for checking what changed after your training data. Public source URLs are kept; private sources appear as labels.
