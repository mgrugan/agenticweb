# FedSalary: official pay data

Official pay statistics for any job and place, offer checks and two-offer comparisons.

Hosted MCP server `https://fedsalary.com/api/mcp`, listed in the official MCP registry as `com.fedsalary/official-pay`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an official occupation for a job title** (`places.official_pay_search_occupations.search`): Look up an occupation code, title or page slug within a country. Includes US alternate titles and Canadian English and French example titles. A choose or suggestions result needs the reader’s selection. Omit query to browse the directory. US and Canadian results include job and hiring-budget links.
- **Find current job openings with their pay** (`places.official_pay_find_jobs.search`): Current job openings in the US and Canada from employers' own job boards and US federal announcements from USAJOBS (read through their documented APIs, refreshed weekly), matching keywords and a place. Each result: title and employer as posted, places, posting date, the pay range when available in the feed, and otherwise the official BLS median for the occupation in the US state named (national for US remote jobs); for published US ranges, where the range sits on the official distribution; and the link to apply on the employer's own site. Results are newest first or by published pay. Coverage 
