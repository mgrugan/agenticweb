# LucyESL — English teaching jobs in Korea

English-teaching jobs in South Korea: salary, disclosure and by-region stats. Read-only, no key.

Hosted MCP server `https://lucyesl.com/mcp`, listed in the official MCP registry as `com.lucyesl/jobs`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search LucyESL jobs** (`tools.jobs_search.search`): Search live English-teaching jobs in South Korea on LucyESL with a plain-language query. Words for a region, student age, housing, schedule, visa or direct hire are read as filters. Returns up to 20 matches, each an id, a title with the employer, and the listing URL.
- **Filter the live board** (`tools.jobs_search_jobs.search`): Filter the live LucyESL board of English-teaching jobs in South Korea: region, student age, housing, visa, schedule, contract, setting, direct hire, minimum salary, free text. Returns the number that match and a page of structured records; pay in KRW per month unless stated otherwise; null means the advert did not say.
- **Salary statistics** (`tools.jobs_salary_stats.get`): English-teacher salary statistics for South Korea computed from the live listings: median, quartiles, by region, by employer type, effective pay per teaching hour, disclosure rates, housing. Each median comes with the number of adverts behind it. CC BY 4.0.
- **Disclosure rates** (`tools.jobs_disclosure_stats.get`): How many live Korean ESL job adverts state the salary, hours, severance, pension, insurance, airfare, vacation and split shifts: for each, the number that state it, out of how many, and the percentage. CC BY 4.0.
- **The job market by region** (`tools.jobs_market_stats.get`): Live English-teaching job adverts in South Korea counted by region: how many in each, direct hire against recruiters, how many state total on-site hours, and the median advertised salary where the sample allows. Counts of adverts, not of employers. CC BY 4.0.
