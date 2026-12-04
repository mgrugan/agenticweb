# HowToAIjob

AI job search: 5,600+ live AI jobs, 50 reviewed platforms, 250-country eligibility & pay checks.

Hosted MCP server `https://howtoaijobs.com/api/mcp`, listed in the official MCP registry as `com.howtoaijobs/howtoaijob`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_curated_platforms** (`search.howtoaijob_search_curated_platforms.search`): Search HowToAIjob's 50 hand-reviewed AI work platforms (Mercor, Outlier, DataAnnotation, Handshake AI, Surge AI, Pareto, Mindrift, OneForma, Prolific, etc.) with dated advertised pay and official URLs.
- **search_live_ai_jobs** (`search.howtoaijob_search_live_ai_jobs.search`): Search 6,000+ current live AI job openings aggregated directly from 35 official company job boards (Anthropic, Scale AI, xAI, Mercor, Handshake AI, GitLab, ElevenLabs, etc.).
- **calculate_real_hourly_pay** (`search.howtoaijob_calculate_real_hourly_pay.get`): Calculate realistic take-home hourly and monthly earnings from an advertised AI training rate after unpaid assessment/queue hours, payout FX/transfer fees, and estimated tax reserve.
- **list_regional_guides** (`search.howtoaijob_list_regional_guides.get`): List HowToAIjob's worldwide continental playbooks (all 6 continents) and local country deep-dive guides.
- **recommend_platforms** (`search.howtoaijob_recommend_platforms.get`): Recommend the top verified remote AI work platforms from HowToAIjob's 50-platform directory tailored to a candidate's country (any of 250 ISO codes/names), primary skill track, experience level, and work/payout preference, automatically excluding blocked or paused platforms.
