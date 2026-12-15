# B2B Growth Index Benchmarks MCP

572-company B2B salary, GTM/AI stack matchups, SEC SaaS spend, and weekly movers (12 MCP tools).

Hosted MCP server `https://b2bgrowthindex.com/mcp`, listed in the official MCP registry as `com.b2bgrowthindex/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look Up SEC Software Sales & Marketing Spend** (`search.mcp_get_software_marketing_spend.get`): Look up a ticker in the 215-company SEC sales and marketing expense index. Returns comparative quarter dates, USD amounts, revenue shares, change in points and source filing. Omit ticker for the matched 98-company summary.
- **Read Paired SaaS Magic Number Filing Example** (`search.mcp_get_saas_magic_number.get`): Read a paired sales efficiency example by ticker. Compares total and issuer-defined subscription revenue between April–June and July–September 2026. Includes the two filings. Omit ticker for sample limits and eligible symbols.
- **Count AI Tool Mentions in Marketing Job Postings** (`search.mcp_get_ai_job_mentions.get`): Count postings that name an AI tool and those placing it in a work context. Covers 894 public marketing ads. Optionally specify a tool or a pair to check both together. Omitting both returns the full table. Counts do not measure adoption.
- **Get ChatGPT Citation Repeatability Overlap** (`search.mcp_get_citation_overlap.get`): Read page and hostname overlap from paired ChatGPT responses on one of three December dates. Defaults to December 11, 2026. Optionally inspect one public question code. Returns sample sizes, method, limits and source links.
- **Check US Marketing Hiring Salary Budget** (`search.mcp_check_marketing_hiring_budge.get`): Compare an annual USD base pay ceiling with dated US marketing job postings. Returns counts and employer source links. Bay Area-heavy sample, not accepted offers or total compensation.
- **Count Marketing Stack Mentions in Job Postings** (`search.mcp_get_marketing_mentions.get`): Count a term and optional second term in a December 2026 sample of 184 US marketing postings. Returns source links and employer counts. Mentions do not establish adoption.
