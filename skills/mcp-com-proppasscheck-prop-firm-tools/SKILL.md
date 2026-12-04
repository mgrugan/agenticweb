# PropPassCheck

Prop firm challenge rules, pass odds from your own trades, fees and rule changes. No affiliates.

Hosted MCP server `https://proppasscheck.com/mcp`, listed in the official MCP registry as `com.proppasscheck/prop-firm-tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find prop firm challenges** (`tools.prop_firm_tools_list_challenges.get`): Lists the prop firm accounts PropPassCheck tracks (evaluation challenges and instant funding), each with its id, targets, loss limits, price and the date the rules were last checked. Filter by firm, account type, market, drawdown type, price and the rules a trading style needs (no daily loss limit, no consistency rule, weekend holding, news trading).
- **Recent prop firm rule changes** (`tools.prop_firm_tools_rule_changes.get`): Changes PropPassCheck has recorded to prop firms' rules, newest first: targets, loss limits, drawdown type, consistency rules, payouts, splits and prices, with the old and new value and whether the change is better or worse for traders. Filter by firm.
- **Test a strategy from its headline numbers** (`tools.prop_firm_tools_test_stats.get`): For a trader with no trade list: estimates the chance of passing, the chance of a first payout and the likely fees per payout from a win rate, reward-to-risk, risk per trade and trades per day. It treats every win and every loss as the same size and every day as alike, so it is rougher than a test of real trades and usually a little optimistic.
- **Prop firm list prices and price changes** (`tools.prop_firm_tools_price_history.get`): List prices with the date tracking began, the lowest list price in the last 30 days and every price change the firm made. Name challenge ids or a firm, or leave both out for every account whose list price changed in the last 90 days. List prices only: PropPassCheck does not track discount codes or use affiliate links.
