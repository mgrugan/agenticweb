# ArtBuild Resource Centre

Canadian construction legislation, official forms and law changes, with sources and check dates.

Hosted MCP server `https://artbuildcorporation.com/mcp`, listed in the official MCP registry as `com.artbuildcorporation/resource-centre`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Canadian construction resources** (`tools.resource_centre_search_construction_resource.search`): Search published ArtBuild Resource Centre records (official legislation, government forms, courts and safety authorities, and ArtBuild templates, checklists and guides) with a natural-language question in English or French. A province or territory (parameter, or named in the question) limits results to it, federal and all-Canada records. The search block says whether the records answer the question ("results"), only partly ("uncertain", with the unmatched words) or not at all ("no_results"), and whether only federal/all-Canada records matched. Each result carries an exact quote from the record
- **List jurisdictions, categories and types** (`tools.resource_centre_list_resource_taxonomy.get`): The 13 provinces and territories, federal and all-Canada scopes, resource categories and types, with how many published records each has.
- **New and upcoming Canadian construction laws** (`tools.resource_centre_list_construction_law_update.get`): Published ArtBuild Law Updates: new and upcoming construction laws, regulations and codes across Canada (federal and the 13 provinces and territories). Each change has its status and in-force date, a plain-language summary, what it means for each affected group (owners, homebuyers, contractors, trades, workers, suppliers, designers) with step-by-step actions, its official source and the date that source was checked. A province or territory also returns federal changes. Plain-language summaries, not legal advice.
- **Search ArtBuild Resource Centre** (`tools.resource_centre_search.search`): Search published Canadian construction resources (official legislation, government forms, courts, safety authorities and ArtBuild templates). Returns ids to pass to fetch. Name a province or territory in the query to get its records first.
