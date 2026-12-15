# Federal bids and hiring data

Open SAM.gov federal contract opportunities and weekly who-is-hiring data. Free, no sign-in.

Hosted MCP server `https://jewellmine.com/mcp`, listed in the official MCP registry as `com.jewellmine/public-data`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open federal contract opportunities** (`data.public_data_search_federal_opportunities.search`): Open U.S. federal contract opportunities from SAM.gov (solicitations, RFQs, sources sought, presolicitations) that are still accepting responses, refreshed daily. Filter by title keywords, NAICS code, place-of-performance state, set-aside, notice type, posted date and deadline. Returns up to 25 notices with title, agency, NAICS, set-aside, place, posted date, response deadline and SAM.gov link.
- **Count open federal contract opportunities** (`data.public_data_count_federal_opportunities.get`): How many open SAM.gov contract opportunities match the filters, broken down by notice type, state, industry, set-aside and agency, plus how many close within 7 days. Use it to size a market before listing notices.
- **Who is hiring in a job category** (`data.public_data_who_is_hiring.get`): This week's employers with the most open jobs in one job category (from employers' own career sites, staffing agencies left out), the employers posting fastest, the top U.S. states and the mix of levels.
- **Job market overview** (`data.public_data_job_market_overview.get`): This week's totals for jobs on employers' own career sites: open and newly posted jobs, remote share, jobs by category, and the employers that posted the most in the last 30 days.
