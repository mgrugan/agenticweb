# DealMahal Hiring Data (free, no key)

Free, no-key live hiring data: who is hiring a role in 20 countries, company hiring trends, pay.

Hosted MCP server `https://dealmahal.com/mcp`, listed in the official MCP registry as `com.dealmahal/hiring`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find hiring lists** (`data.hiring_find_hiring_lists.search`): List DealMahal's live hiring lists (companies hiring a role in a country, or remote). Filter by a role and/or place in plain words, e.g. role 'data engineer', place 'India'. Returns each list's company and job counts and its id for get_hiring_list.
- **Weekly Hiring Index** (`data.hiring_get_hiring_index.get`): The latest weekly DealMahal Hiring Index: change in open jobs at the same companies vs last week, companies posting the most new jobs, biggest increases and decreases, fastest growing roles and best paid US roles.
- **Global companies hiring in India** (`data.hiring_get_india_hiring.get`): India hiring from global companies' official job boards, updated at least every 3 days. view 'global': companies that hire mostly outside India, ranked by open India roles. view 'new': global companies with only fresh India openings (every open India role posted in the last 90 days, hiring elsewhere 60+ days longer), newest first. This is fresh hiring, NOT proof the company is new to India: many have had Indian offices for years. view 'us': companies whose biggest hiring country is the US, hiring in an Indian city. view 'remote': remote roles listed in India. view 'freshers': entry-level and i
