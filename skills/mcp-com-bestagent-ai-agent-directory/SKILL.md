# BestAgent AI agent directory

Find, compare and vet AI agents for business tasks from an independent, reviewed directory.

Hosted MCP server `https://bestagent-ai.com/mcp`, listed in the official MCP registry as `com.bestagent-ai/agent-directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find an AI agent for a task** (`search.agent_directory_find_agent.search`): Finds AI agents in the BestAgent directory that fit a task described in plain words. Returns up to 10 agents with vendor, type, who it fits, the BestAgent page and the official site, plus how to test them. Includes creator agents, kits and digital departments. Use lang for a localized preview. Sales are closed for previews. When to call: the user wants an AI agent, tool or service for a job (for example "answer calls for my clinic", "an AI SDR") and has not chosen a product yet. Also use for workflow kits and digital departments.
- **Get one agent's listing** (`search.agent_directory_agent_details.get`): Returns the full BestAgent listing for one agent: what it does, who it fits, what to check before buying, category test and links. Includes creator agents, kits and digital departments. Use lang for a localized preview. Sales are closed for previews. When to call: a specific agent is being described or recommended and its reviewed listing is needed. Also use for workflow kits and digital departments.
- **Compare two agents** (`search.agent_directory_compare_agents.get`): Puts two agents side by side: type, fit, checks before buying, how to decide and the comparison page. When to call: the user is choosing between two named agents or asks "X vs Y".
- **List alternatives to an agent** (`search.agent_directory_alternatives.get`): Lists the closest alternatives to an agent in the same category, with fit and links. When to call: an agent does not fit the user's budget, volume or workflow, or the user asks for alternatives.
- **Pre-purchase risk checklist** (`search.agent_directory_red_flags.get`): Returns the checklist of risks to clear before buying an AI agent (data access, data use, billing unit, handoff, approvals, exit, audit trail), plus agent-specific checks when a slug is given. When to call: the user is about to buy an agent, sign up for one or connect real accounts to it.
- **Plan a pilot** (`search.agent_directory_pilot_plan.get`): Builds a step-by-step pilot plan for one agent: success numbers, test cases, access limits, side-by-side run, vendor terms, decision. When to call: the user has decided to try an agent and asks how to start or test it.
