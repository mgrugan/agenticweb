# College Cost Calculator by College Azimuth

College cost and student loan checks for U.S. schools under the federal loan rules since July 2026.

Hosted MCP server `https://mcp.collegeazimuth.com/mcp`, listed in the official MCP registry as `com.collegeazimuth/college-azimuth`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a school** (`tools.college_azimuth_find_school.search`): Search the U.S. colleges College Azimuth publishes, by name, abbreviation (UIC, MIT) or part of a name, optionally within one state. When ambiguous, the note asks which campus the user means. Returns each match's slug, which the other College Azimuth tools take, and links to its pages on collegeazimuth.com. Schools outside College Azimuth's published list aren't returned.
- **Federal loan rules, dated** (`tools.college_azimuth_get_loan_rules.get`): The federal student loan terms and rules College Azimuth uses, with dates and sources: this year's rates and fees, student loan limits, Parent PLUS caps, the repayment plans for loans made on or after July 1, 2026 (the tiered standard plan and RAP) and for older loans, the basic-expense allowances and tier ladders, and the dates when rules change. Explains the plans and calculates no payments itself; parent_check and family_check show the Parent PLUS standard-plan bill.
