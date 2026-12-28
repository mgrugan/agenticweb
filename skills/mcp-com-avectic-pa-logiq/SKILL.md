# PA LogiQ

Prior authorization answers for every specialty: payer, plan and codes in, cited answer out.

Hosted MCP server `https://www.palogiq.com/mcp`, listed in the official MCP registry as `com.avectic/pa-logiq`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Coverage lookup** (`tools.pa_logiq_get_coverage_scope.get`): Free. Describe what PA LogiQ covers today: payers, plan products and states, coverage by service group across every specialty (payer and plan counts per group), total requirement rules, the outpatient injection plans verified clause by clause, how to get answer access, and the limits of every answer. Returns the payer keys and exact plan product names that PA LogiQ answers use. Read-only, no key, not counted.
- **Policy change report** (`tools.pa_logiq_get_policy_changes.get`): Free. What changed in our payer rule lists since a date: lists added or updated, with how many codes were added, removed or changed, and any cited payer document the policy watcher saw change since we extracted it (answers on that document return check_plan until we re-extract). Useful for spotting which payers changed without re-checking every order. since must be YYYY-MM-DD; leave payer_key out for every payer. Counts only, never code lists. Read-only, no key, not counted.
