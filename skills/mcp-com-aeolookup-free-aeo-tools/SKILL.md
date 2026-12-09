# AEO Lookup

Free AI crawler, schema, llms.txt and answer-readiness checks for public web pages. No API key.

Hosted MCP server `https://aeolookup.com/mcp`, listed in the official MCP registry as `com.aeolookup/free-aeo-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **AI savings calculator** (`search.free_aeo_tools_calculate_ai_savings.get`): Estimates how much a UK business could save a year by handing admin to AI: a range in pounds from team size, weekly admin hours per person, hourly pay (default the ONS 2025 UK median) and sector exposure (Department for Education ranking), with two or three insights. Partial by design: the free AI audit gives the full breakdown. Free, no key. Docs: https://aeolookup.com/ai-calculators/ai-savings-calculator/
- **Is my job at risk from AI?** (`search.free_aeo_tools_check_job_ai_risk.get`): Rates a UK occupation's exposure to AI (high, medium or low, following the Department for Education's 2023 ranking), the share of its tasks AI can do today and the tasks it reaches first. Free, no key. Docs: https://aeolookup.com/ai-calculators/is-my-job-at-risk-from-ai/
