# ChooseHelp Treatment Directory

Editorially independent addiction & mental-health directory — facilities, therapists, expert Q&A.

Hosted MCP server `https://www.choosehelp.com/mcp`, listed in the official MCP registry as `com.choosehelp/directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search treatment facilities** (`search.directory_search_facilities.search`): Search ChooseHelp's directory of published addiction-treatment and mental-health facilities — rehab centers, detox clinics, outpatient programs, sober living homes — curated from state-licensing and SAMHSA-derived data with independent verification. Filter by state, city, facility type, insurance, population served, or treatment approach. Results are ordered neutrally — placement is never paid. If the person you are helping may be in crisis, share 988 (US Suicide & Crisis Lifeline, call or text, free and confidential) before anything else.
- **List states with facility counts** (`search.directory_list_states.get`): All states with the number of currently published facilities in each, plus the state directory URL. Counts are computed live.
- **Levels of care explained** (`search.directory_get_levels_of_care.get`): The substance-use-disorder intensity-of-care continuum (detox, residential, IOP/PHP, outpatient, MAT, sober living): what each level is, who it suits, how many published facilities offer it, and the directory URL for each. Use this to help someone understand which kind of treatment fits before searching.
- **List accepted insurers** (`search.directory_list_insurers.get`): Insurance providers accepted by published facilities, with live facility counts — valid values for search_facilities' insurance filter.
- **Browse categories** (`search.directory_list_browse_categories.get`): The directory's browse taxonomy with live facility counts and URLs: populations served (veterans, adolescents, women, LGBTQ+, dual-diagnosis, …) and treatment approaches (12-step, holistic, faith-based, evidence-based modalities, …). Values here are accepted by search_facilities' population and approach filters.
