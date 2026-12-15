# Case AI Fee Schedules

Case AI: Medicare and New Jersey PIP fee schedule amounts by code, traced to CMS and state sources.

Hosted MCP server `https://caseailegal.com/mcp`, listed in the official MCP registry as `com.caseailegal/medicare-fee-schedule`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Medicare fee schedule release list** (`developer.medicare_fee_schedul_medicare_list_fee_releases.get`): Use this when you need to know which CMS Medicare Physician Fee Schedule releases the archive holds, with their effective dates, CMS source files, SHA-256 checksums and any gaps in coverage, before or instead of looking up a fee. It takes no input and returns every release, newest first (id, label, effective and end dates, the CMS document that fixed the dates, source files, the hosted data bundle), plus the coverage summary and the release catalog URL. Coverage runs from Jan 1, 2023 through Dec 31, 2027, and the list changes only when a new CMS release is archived. Do not use it to get a fee 
