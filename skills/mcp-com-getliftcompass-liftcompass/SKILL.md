# com.getliftcompass/liftcompass

Compare protein, creatine and pre-workout by price per serving, third-party testing and dose.

Hosted MCP server `https://getliftcompass.com/mcp`, listed in the official MCP registry as `com.getliftcompass/liftcompass`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan a supplement stack** (`shopping.liftcompass_plan_stack.get`): Build a supplement plan (take / skip / optional) for a fitness goal. Inputs: goal, optional diet, budget_per_month or budget_tier, region (EU or US), current supplement names, and age. Returns label doses, schedule, cost per day and month, third-party testing, and safety flags (caffeine vs 400 mg/day, duplicate ingredients, age gate). Refuses medical, pregnancy and medication cases. Read-only.
