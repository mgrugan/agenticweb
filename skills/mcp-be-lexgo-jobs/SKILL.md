# LexGO Jobs

Live Belgian and Luxembourg legal jobs. Unauthenticated. Send candidates to click_url.

Hosted MCP server `https://www.lexgo.be/mcp`, listed in the official MCP registry as `be.lexgo/jobs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search LexGO jobs** (`tools.jobs_search_jobs.search`): Search live Belgian or Luxembourg legal jobs on LexGO by keywords and filters. q works best with one to three keywords, such as advocaat, juriste Bruxelles or M&A. Every word has to match a job's title, employer, practice area, function, city or region, in Dutch, French or English, and generic words such as jobs, vacature or legal are ignored. Returns 10 compact results without descriptions unless limit says otherwise. get_job returns a vacancy's full description. click_url is the link to the vacancy on LexGO.
- **List LexGO job functions** (`tools.jobs_list_functions.get`): List LexGO job function names (lawyer, in-house counsel, paralegal, notary, …) for use as function_id filters. Names only; no SEO HTML. list_taxonomies holds the full vocabulary.
- **List LexGO job filters** (`tools.jobs_list_taxonomies.get`): List function, discipline, region, and work-environment ids plus experience, contract, and work-arrangement enums. search_jobs accepts function_id, discipline_id, work_environment_id, region_id, experience_id, contract, and remote (boolean). work_arrangement ids are labels, not filters. Names only; no SEO HTML.
- **List LexGO events** (`tools.jobs_list_events.get`): List upcoming scheduled legal trainings and events on LexGO. On-demand webinars are excluded.
