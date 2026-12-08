# KnowJudges

Source-linked research on U.S. judges, courts, cases, and judicial analytics.

Hosted MCP server `https://mcp.knowjudges.com/mcp`, listed in the official MCP registry as `com.knowjudges/knowjudges`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_judges** (`data.knowjudges_find_judges.search`): Find likely US judges by identifying search text, optionally narrowed by court, state, or county. Use this before requesting a profile when the canonical KnowJudges profile URL is unknown. Specifically named matches may have historical or uncertain service; retain their reported status. Returns at most 10 matches linked to canonical KnowJudges profiles; empty and bulk searches are unavailable.
- **find_court** (`data.knowjudges_find_court.search`): Find a court by name or location when the user asks for court identity, metadata, or a judge roster and its KnowJudges identity is unknown. For a named judge's courtroom presentation or practice rules, use get_courtroom_presentation_rules. Optionally narrow by jurisdiction or state. Returns at most 10 courts with names, state/jurisdiction, and canonical public URLs. No pagination or bulk listing is available. Use the returned court_url with get_court.
- **compare_immigration_analytics** (`data.knowjudges_compare_immigration_analytic.get`): Compare highest/lowest recorded immigration rates by judge or court, jointly filtered by state, nationality and calendar/fiscal proceeding-completion year. Defaults to asylum_denial_rate and minimum_decisions 1; a larger minimum is optional. Include small samples with decision counts and labels. Asylum percentages use grants plus denials, with procedural outcomes separate. At most ten results. Use proceeding_removal_rate only for explicitly requested broader proceeding outcomes. Historical rates do not predict individual outcomes or imply a choice of judge.
- **get_directory_counts** (`data.knowjudges_get_directory_counts.get`): Canonical Core counts for Judges, Courts and Courthouses, plus public biography, courtroom-rule and analytics coverage with category counts and snapshot date.
