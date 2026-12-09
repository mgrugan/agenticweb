# Universal Agents

Ask Universal Agents what we sell (Interplay), pricing, and FAQs; draft an intro email.

Hosted MCP server `https://universalagents.ai/mcp`, listed in the official MCP registry as `ai.universalagents/universal-agents`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Universal Agents** (`tools.universal_agents_about_universal_agents.get`): What Universal Agents sells (Interplay: the brain, the playbook, Living Blocks, the universal agent), how an engagement starts, and who it is for.
- **Get pricing** (`tools.universal_agents_get_pricing.get`): Universal Agents pricing: the paid pilot, the cost to continue rollout, and licensing and support.
- **Answer a frequently asked question** (`tools.universal_agents_answer_faq.get`): Answers common questions about Universal Agents: agent readiness, working with teams, industries, timeline, what makes us different, data safety, adoption. Omit the question to get all of them.
- **Request an intro call** (`tools.universal_agents_request_intro.get`): Drafts an intro email to Universal Agents for the person you are helping, with a mailto link they can send. Sends nothing itself.
