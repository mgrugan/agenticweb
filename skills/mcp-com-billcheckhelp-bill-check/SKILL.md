# Bill Check

Medical bill help: hospital free care, check a bill against your EOB, find unclaimed money. Free.

Hosted MCP server `https://billcheckhelp.com/mcp`, listed in the official MCP registry as `com.billcheckhelp/bill-check`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a medical bill's numbers** (`search.bill_check_check_bill_numbers.get`): Check a medical bill against the insurance letter (EOB) with the numbers the user reads off them. Says in plain words what the user may owe, if the user may get money back, what to do next and what to say when the user calls the billing office. Uses the same rules as the Bill Check app. Leave out a number the user doesn't have. Not legal or medical advice.
- **Find unclaimed money by state** (`search.bill_check_unclaimed_money_by_state.get`): Give the official, free site where the user can look up their name for unclaimed money in their U.S. state (old paychecks, deposits, refunds), plus the U.S. government places to look for back pay, old pensions, tax refunds, lost savings bonds, closed banks, FHA refunds and VA life insurance. Searching is always free on these sites.
