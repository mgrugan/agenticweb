# 1Court Directory

US county court directory: clerk, courthouse address, e-filing, filing fees, and case lookup.

Hosted MCP server `https://state.1court.ai/api/mcp`, listed in the official MCP registry as `ai.1court.state/court-directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List deadline rule sets** (`places.court_directory_list_rule_sets.get`): List every deadline rule set 1Court covers, with rule counts and scope. Coverage: Deadlines: California in depth (civil, family, probate, eviction, small claims, government claims, criminal, juvenile, appeals, agencies, pre-suit clocks, special proceedings, statutes of limitations; local rules for all 58 counties), federal civil and criminal, federal bankruptcy, and a partial Texas set. Other states’ deadlines are not covered. Court directory: every U.S. county. Use the rule_set ids with search_rules, get_rule and calculate_deadline.
- **Search deadline rules** (`places.court_directory_search_rules.search`): Find deadline rules by plain words (for example "opposition to motion", "answer complaint", "notice of appeal"). Searches rule names, ids, citations and triggers. Optionally limit to one rule_set (TX, CA, CA-FAM, CA-APP, US, US-BK, US-CRIM, CA-PROB, CA-UD, CA-SC, CA-GOV, CA-CRIM, CA-JUV, CA-AGENCY, CA-PRESUIT, CA-SPECIAL, CA-SOL). Returns up to 20 rules with their rule_set, rule_id and rule page URL; use get_rule or calculate_deadline next.
- **List covered states** (`places.court_directory_list_states.get`): List the U.S. states in the 1Court Directory, with how many counties each has. Use this to discover coverage before looking up a county.
- **Search courts** (`places.court_directory_search_courts.search`): Search the 1Court Directory by county or state name, courthouse name, city, or phone number. Returns matching counties and courthouses with their 1Court page URLs.
