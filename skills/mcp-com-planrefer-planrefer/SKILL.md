# PlanRefer

Health coverage eligibility, Marketplace plans, and rule changes for the United States.

Hosted MCP server `https://planrefer.com/mcp`, listed in the official MCP registry as `com.planrefer/planrefer`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List free preventive care** (`shopping.planrefer_list_preventive_care.get`): Free preventive care for a person's age. Use this when a person asks which checkups, screenings, or vaccines they can get at no cost.
- **Get Medicaid and Marketplace rule changes** (`shopping.planrefer_get_policy_updates.get`): Medicaid and Marketplace rule changes by state, with the date each takes effect. Use this when a person asks what changed or will change in Medicaid or Marketplace rules. It returns the federal changes, which apply in every state, and the changes of each state.
