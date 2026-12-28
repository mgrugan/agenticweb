# ChooseHelp Treatment Directory

Editorially independent addiction & mental-health directory — facilities, therapists, expert Q&A.

Hosted MCP server `https://www.choosehelp.com/mcp`, listed in the official MCP registry as `com.choosehelp/directory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search treatment facilities** (`search.directory_search_facilities.search`): Search ChooseHelp's directory of published addiction-treatment and mental-health facilities — rehab centers, detox clinics, outpatient programs, sober living homes. Filter by state, city, level of care, dual diagnosis, insurance, facility type, population served, or treatment approach. Results are ordered neutrally — placement is never paid. It does not know bed availability, prices or which center is best. A field that is missing is not known; it is not a no. Listings are compiled from public sources (SAMHSA data and provider websites) and from operators; many were prepared with AI. They can 
- **List states with facility counts** (`search.directory_list_states.get`): All states with the number of currently published facilities in each, plus the state directory URL. Counts are computed live.
- **Levels of care explained** (`search.directory_get_levels_of_care.get`): The substance-use-disorder intensity-of-care continuum (detox, residential, IOP/PHP, outpatient, MAT, sober living): what each level is, who it suits, how many published facilities offer it, and the directory URL for each. Use this to help someone understand which kind of treatment fits before searching.
- **List insurers** (`search.directory_list_insurers.get`): Insurance providers that published facilities are listed as accepting, with live facility counts — valid values for search_facilities' insurance filter.
- **Browse categories** (`search.directory_list_browse_categories.get`): The directory's browse taxonomy with live facility counts and URLs: populations served (veterans, adolescents, women, LGBTQ+, dual-diagnosis, …) and treatment approaches (12-step, holistic, faith-based, evidence-based modalities, …). Values here are accepted by search_facilities' population and approach filters.
