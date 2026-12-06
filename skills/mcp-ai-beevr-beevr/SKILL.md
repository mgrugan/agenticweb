# BeevR

Read-only access to BeevR's services, fixed-price MVP packages, case studies and articles (EN/VI).

Hosted MCP server `https://beevr.ai/mcp`, listed in the official MCP registry as `ai.beevr/beevr`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BeevR** (`shopping.beevr_search_beevr.search`): Search BeevR services, shipped case studies and articles (AI agents, MVP cost, HIPAA/PCI compliance, offshore development in Vietnam). Returns ranked matches with URLs.
- **Get BeevR pricing** (`shopping.beevr_get_pricing.get`): Get BeevR fixed-price packages (Pitch Demo, Investor MVP, Flagship Sprint) with price, duration and what is included.
- **List BeevR services** (`shopping.beevr_list_services.get`): List BeevR services (AI agent development, AI development, MVP development, HIPAA and fintech MVPs, custom software, offshore development in Vietnam) with summaries and URLs.
- **List BeevR case studies** (`shopping.beevr_list_case_studies.get`): List production systems BeevR has shipped (healthcare AI, security agent, AI B2B matchmaking, fintech payments, manufacturing) with key results and stack.
- **List BeevR articles** (`shopping.beevr_list_articles.get`): List BeevR blog articles (newest first), optionally filtered by a keyword query.
- **About BeevR** (`shopping.beevr_about_beevr.get`): Who BeevR is, its AI capabilities (production agents, HIPAA AI, GraphRAG, Kite framework) and how to contact the team.
