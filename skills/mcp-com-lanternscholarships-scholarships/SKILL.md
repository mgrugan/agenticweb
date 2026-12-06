# Lantern Scholarships

Search US college scholarships, open now or opening later; links to each award and provider.

Hosted MCP server `https://lanternscholarships.com/mcp`, listed in the official MCP registry as `com.lanternscholarships/scholarships`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search scholarships (open now or opening later)** (`search.scholarships_search_open_scholarships.search`): Search college scholarships that are open now or opening later (each result says which; open-now ones come first). Matches by meaning, so describe the student's interests or situation in plain words. Filters: for (high_school, the default, or college), state (two-letter code), study_state (the state they plan to go to college in, for awards there open to students from any state, plus national ones), grade (9-12), field of study, group (such as first_gen or military_family), military (any military-connected award, or dependents, spouses, veterans_service, gold_star or rotc_academies), not_in_sc
- **Open scholarships with a deadline in the next 30 days** (`search.scholarships_list_closing_soon.get`): List open scholarships with a posted deadline in the next N days (default 30, at most 30), soonest first. Optional filters: for (high_school or college), state, grade, field, group, military, not_in_school.
