# Resume Risk Checker by HireGPS

Checks job dates for short stays and gaps, and looks up HireGPS resume risks and CV language rules

Hosted MCP server `https://risk-checker.hiregps.app/mcp`, listed in the official MCP registry as `app.hiregps/resume-risk-checker`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List resume risks** (`tools.resume_risk_checker_list_resume_risks.get`): Lists the 40 named rules HireGPS checks on a CV, as published on hiregps.app: each rule's name, severity, scoring category and source page. Example input: {} (no arguments)
- **CV language rule by country** (`tools.resume_risk_checker_get_cv_language_rule.get`): Returns which language employers in one country expect a CV in, with the evidence grade and sources, from the HireGPS CV language research published on hiregps.app (20 countries). Example input: {"country": "Germany"}
- **Scoring category weights** (`tools.resume_risk_checker_get_scoring_method.get`): Returns the starting weights of the eight scoring categories in the HireGPS model for one seniority level, or for all seven levels, as published on hiregps.app. Example input: {"seniority": "Senior"}
