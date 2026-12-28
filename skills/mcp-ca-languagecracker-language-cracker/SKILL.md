# Language Cracker

Express Entry language points, CLB score conversion and exam prep courses. Read-only, no sign-in.

Hosted MCP server `https://languagecracker.ca/mcp`, listed in the official MCP registry as `ca.languagecracker/language-cracker`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List exam courses** (`tools.language_cracker_list_courses.get`): Exam preparation courses on Language Cracker, with language, what each is used for and its page. Optional filter by language or free text.
- **Get plans and prices** (`tools.language_cracker_get_plans.get`): Current plans and monthly prices in Canadian dollars, a feature-by-feature table of what the free account and each plan include, and renewal and refund terms.
- **Scores needed for a CLB level** (`tools.language_cracker_clb_requirements.get`): The score needed in each skill, on every accepted test, to reach a given CLB level (4 to 10). Also returns Express Entry minimum levels and the French additional-points rule.
