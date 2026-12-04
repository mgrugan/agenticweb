# Amaltash Investment & Retirement Calculators

Compound interest, CD, 401(k), Roth IRA, RMD, amortization and mortgage payoff calculators.

Hosted MCP server `https://tools.amaltash.com/mcp`, listed in the official MCP registry as `com.amaltash/calculators`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List investments and how each can be used** (`tools.calculators_list_assets.get`): Lists the long-run market rates, which can be used for future plans, and common stocks and funds, which can only be used to look at the past. Stock questions work for any US stock or fund we hold history for, past only. Use it to find a valid long-run rate id.
- **Compound Interest Calculator** (`tools.calculators_compound_interest.get`): Compound interest calculator with an interactive chart. Works out what a starting amount and monthly deposits grow to at a fixed rate, compounded daily, monthly or yearly, and gives the APY. Use it for savings growth, CD and high-yield savings balances, future value at a fixed rate, and questions like what $10,000 becomes in 10 years at 5%. People ask for it as "compound interest calculator", "daily compound interest calculator" or "how to calculate compound interest".
- **Net Worth Calculator** (`tools.calculators_net_worth_check.get`): Net worth calculator with an interactive chart. Subtracts debts from assets and, when an age is given, shows the median net worth for that age group from a US government survey. Use it for a net worth total or a net worth by age comparison. People ask for it as "net worth calculator", "net worth by age calculator" or "what is my net worth".
