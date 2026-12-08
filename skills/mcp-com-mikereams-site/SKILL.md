# Mike Reams: architecture writing, diagrams and toolbox

Read-only search of mikereams.com: CSDM diagrams, posts and the Architect's Toolbox

Hosted MCP server `https://mikereams.com/mcp`, listed in the official MCP registry as `com.mikereams/site`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the site** (`search.site_search_site.search`): Search Mike Reams's posts, work items, diagrams and agent skills by keyword. Returns titles, one-line summaries and canonical URLs, best match first.
- **List the diagrams** (`search.site_list_diagrams.get`): List the reference diagrams, including the CSDM models drawn in Blueprint Modeler, with each one's summary, page, downloadable model file and Open-in-Blueprint-Modeler link where there is one.
- **List the agent skills** (`search.site_list_skills.get`): List the skills in the AI Library, filtered by origin, category or keyword. An original (written by Mike) comes with its install command; a curated one (someone else's work that he reviewed) with its author and source. Each has a page with the details.
- **Look up the Architect's Toolbox** (`search.site_list_toolbox.get`): Find tools, methods and learning resources from the Architect's Toolbox Guide, filtered by architecture role, kind or keyword. Returns access and license notes and a link to each entry's details and sources.
