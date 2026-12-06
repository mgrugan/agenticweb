# FinalPeace

State document requirements for all 50 US states, an after-a-loss checklist, and a planning gap chec

Hosted MCP server `https://mcp.finalpeace.co/mcp?src=registry`, listed in the official MCP registry as `co.finalpeace/estate-planning`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **After-a-loss checklist** (`tools.estate_planning_get_after_loss_first_steps.get`): Get the practical checklist of what has to be done after someone dies, organized by when it actually matters: the first 24-48 hours, the first week, the first month, and ongoing. Use this when someone has recently lost a person and is asking what to do, what comes first, or what they might be forgetting. No account needed.
- **Assess planning gaps** (`tools.estate_planning_assess_estate_planning_gaps.get`): Score how prepared someone's end-of-life planning is and rank what is missing by consequence. Pass whichever answers are known; unanswered areas are reported back as questions to ask. Use this when someone wants to know where they stand, what to do first, or whether their planning has holes. No account needed.
- **Connect a FinalPeace account** (`tools.estate_planning_connect_finalpeace_account.get`): Explain how to connect an existing FinalPeace account so the member tools (vault contents, personal checklist progress, next steps) become available. Use this only if someone says they already have a FinalPeace account and wants their own data.
