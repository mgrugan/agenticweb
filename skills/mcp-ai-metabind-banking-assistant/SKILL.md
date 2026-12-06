# Banking Assistant (Metabind demo)

Demo personal-finance MCP App: spending, subscriptions, and net worth as interactive UI.

Hosted MCP server `https://mcp.metabind.ai/IgJH0BzIn4LlfnCbcDc7/projects/GLbHk5i3GLlIYcF63XFl`, listed in the official MCP registry as `ai.metabind/banking-assistant`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_net_worth** (`finance.banking_assistant_get_net_worth.get`): Net worth history + account balances. Numbers to reason with — to display, use net_worth_trend.
- **get_spending_breakdown** (`finance.banking_assistant_get_spending_breakdown.get`): Categorized spending + prior-period comparison. Numbers to reason with — to display, use spending_breakdown.
- **get_subscriptions** (`finance.banking_assistant_get_subscriptions.get`): Recurring-charge detection. Numbers to reason with — to display, use the subscriptions card.
- **get_transactions** (`finance.banking_assistant_get_transactions.get`): Raw transactions by category or merchant, ~12 months of history. Numbers to reason with — to display, use transaction_list.
- **Net Worth Trend** (`finance.banking_assistant_net_worth_trend.get`): Render net_worth_trend: Net worth: current total, change over the period, a trend chart, and the account balances behind it. It loads its own data. To compare periods against each other pass chartStyle:'bar' plus groupBy ('year' for this-year-vs-last-year, 'month' for month-by-month) — each bar is that period's closing balance.
- **Spending Breakdown** (`finance.banking_assistant_spending_breakdown.get`): Render spending_breakdown: Spending split by category for a period: a composition bar plus a ranked category list. It loads its own data — pass the period alone for the whole picture, which is what a broad 'where did my money go' question wants. Use highlight only on a follow-up about particular categories; it dims everything else, so on an opening question it hides most of the answer.
