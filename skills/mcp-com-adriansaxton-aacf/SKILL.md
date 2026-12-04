# AI Adoption Controls Framework (AACF)

Read-only AI Adoption Controls Framework: controls, Level 3 criteria, standards cross-references

Hosted MCP server `https://aacf.adriansaxton.com/mcp`, listed in the official MCP registry as `com.adriansaxton/aacf`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Framework overview** (`tools.aacf_get_framework_info.get`): Version, scale, overlays, owner roles, lifecycle stages, the cross-referenced standards and how to cite AACF. Call this first.
- **List domains and controls** (`tools.aacf_list_domains.get`): Every domain with its summary and the ID and title of each control in it.
- **Search controls** (`tools.aacf_search_controls.search`): Find controls by words in their title, objective, rationale, criteria or questions, optionally filtered by domain, overlay, owner role or lifecycle stage. Returns summaries; use get_control for detail.
- **Self-assessment questions** (`tools.aacf_get_assessment_questions.get`): Questions, evidence and the applicable Level 3 criteria for one domain (or a published profile), for a self-assessment the user's own assistant runs. Pass the overlays that apply to the organisation. Answers are never sent to this server. Call with no domain to list the domains.
- **Scoring rules** (`tools.aacf_get_scoring_rules.get`): The assessor rulebook: scope, statuses, how to place a level (Level 3 needs every applicable criterion met; never round up), evidence, targets and how to report.
