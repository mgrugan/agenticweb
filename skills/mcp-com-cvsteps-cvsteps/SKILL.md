# CV Steps

Career-change data for AI assistants: where a job leads next, US pay and openings.

Hosted MCP server `https://cvsteps.com/mcp`, listed in the official MCP registry as `com.cvsteps/cvsteps`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search US occupations** (`data.cvsteps_search_occupations.search`): Find US occupations by job title or keyword, for example 'nurse', 'teacher' or 'truck driver'. Matches the O*NET title, the plain job title and alternate names, closest first; everyday titles such as 'nurse', 'high school teacher' or 'police officer' put the main occupation first, and among equal matches the bigger occupation (more openings a year) comes first. Returns slug, O*NET code, openings a year and link for each. Call this first when you do not know the exact occupation, then pass a slug to get_occupation or find_exit_routes. 917 occupations, US data only.
- **Latest Career Changer Hiring Index** (`data.cvsteps_get_hiring_index.get`): The latest monthly Career Changer Hiring Index from CV Steps: the share of open roles on public employer job boards that ask for no hard degree, two years of experience or less, and are not senior or manager titles ('open door' roles). Returns the month, snapshot date, postings, unique roles, boards read, the headline share with its definition, and breakdowns by role family, country and sector, with the page and method links. Use it for 'who hires without a degree'. Our own count of three job board platforms, not government data.
- **What CV Steps is and what it costs** (`data.cvsteps_get_cvsteps_info.get`): What CV Steps is: the four steps, what is free, the price and terms of the pass, the refund rule, what it never does, what this MCP server does not do, and the main links including support. Call it when the person asks about CV Steps itself, its price or its limits.
