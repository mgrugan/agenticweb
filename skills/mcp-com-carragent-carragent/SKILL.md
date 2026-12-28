# Carragent

Carragent's AI agents for small businesses, its plans and prices. Read-only, no key.

Hosted MCP server `https://carragent.com/api/mcp`, listed in the official MCP registry as `com.carragent/carragent`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Carragent's agents** (`tools.carragent_list_agents.get`): List every Carragent AI agent: what it does, when it runs, what waits for the owner's approval, what it never does and which tools (Stripe, Google Calendar, HubSpot…) it connects to. Use it when a user asks what Carragent can do or wants to compare the agents. Returns { agents: [...] }, one object per agent with its id for get_agent.
- **List Carragent's plans and prices** (`tools.carragent_list_plans.get`): List Carragent's plans with monthly and yearly prices in USD cents (plus applicable taxes), their limits, the free-trial length and the refund terms. Every plan is paid: there is no free plan. Use it when a user asks how much Carragent costs, whether it is free or which plan fits. Returns { plans: [...], terms: {...} }.
- **Search Carragent** (`tools.carragent_search_carragent.search`): Keyword search over Carragent's agents and plans, best match first. Use it to find the agent for a task in the user's words, such as 'chase late invoices' or 'confirm appointments'. Returns { results: [...] }, each with its kind (agent or plan), id, name, description and score.
