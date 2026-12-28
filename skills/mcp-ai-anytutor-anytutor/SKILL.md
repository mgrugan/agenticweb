# ANYTUTOR

Find courses and teachers for anything you want to learn, ask the teacher, read free lessons.

Hosted MCP server `https://api.anytutor.ai/mcp`, listed in the official MCP registry as `ai.anytutor/anytutor`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_courses** (`search.anytutor_find_courses.search`): Find online courses and real teachers on ANYTUTOR (anytutor.ai) for what someone wants to learn, in any language — e.g. 'law of attraction', '引き寄せの法則', '吸引力法则', 'CFA ethics', '宅建'. Returns matching courses (title, teacher, price, sample lessons, link) and teachers who give live 1-on-1 lessons. First lesson of every course is free.
- **list_plans** (`search.anytutor_list_plans.get`): List ANYTUTOR membership plans (prices in USD, credits per month). Official courses are included in membership.
- **my_account** (`search.anytutor_my_account.get`): Show the connected user's ANYTUTOR account: email, credits left, membership plan. Needs the user's API key.
