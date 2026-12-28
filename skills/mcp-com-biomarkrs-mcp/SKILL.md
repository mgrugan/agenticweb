# BioMarkrs

Biotech news plus drug, company and condition lookups. Free, read-only, no API key.

Hosted MCP server `https://biomarkrs.com/mcp`, listed in the official MCP registry as `com.biomarkrs/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search news articles** (`media.mcp_searchnewsarticles.search`): Search BioMarkrs' own published news articles (algorithmically synthesized from public sources such as company releases and regulatory filings, with no human editorial review; stored in BioMarkrs' database), optionally filtered by company, condition, drug, and/or category. Returns published articles only — each with a headline, a short (~200-char) summary, an ISO publication date, the `ticker` and `companyName` of the company the article is mainly about (null when it names none), a pagePath to its BioMarkrs article page (exposed as an absolute url over MCP), and an `origin` naming the source r
- **Get a report summary** (`media.mcp_getreportsummary.get`): Get the public executive summary teaser for one BioMarkrs company, drug, or condition research report, along with entity metadata, report date/age, and canonical `pagePath` (exposed as an absolute `url` over MCP). Returns strictly the public `executiveSummary` teaser (no gated deep-dive sections). Resolve names with `lookupCompany`, `lookupDrug`, or `lookupCondition` first when needed.
