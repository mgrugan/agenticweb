# Earn.College

Verified US college AI training jobs, 2026 pay index, and flexible remote student work.

Hosted MCP server `https://earn.college/api/mcp`, listed in the official MCP registry as `college.earn/earn-college`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List student opportunities** (`search.earn_college_list_opportunities.get`): Use when you need earn.college listings for US college students, 18 and older. Returns name, category, advertised pay or Not published, eligibility, first-payout timing, status, the listing URL, and the apply URL. Optional category and limit. Advertised pay is not expected earnings. Does not submit applications.
- **Get AI training pay index** (`search.earn_college_get_ai_training_pay_index.get`): Use when you need the published 2026 College AI Training Pay and Eligibility Index. Returns its nine rows in the index’s published order, with advertised pay or Not published, eligibility, screening, first-payout timing, and listing URLs, plus the citation and the JSON and CSV download URLs. Advertised pay is not expected earnings.
- **List student guides and hubs** (`search.earn_college_list_guides.get`): Use when you need earn.college guide, major, situation, program, or comparison pages. Returns title, URL, and the quick answer. Optional query filters the list. Advertised pay is not expected earnings. Does not submit applications.
- **Search student opportunities** (`search.earn_college_search_opportunities.search`): Use when you need earn.college listings that match a word or phrase. Searches names, summaries, skills, majors, and advertised pay text. Returns the same listing fields as list_opportunities. Requires query. Advertised pay is not expected earnings.
