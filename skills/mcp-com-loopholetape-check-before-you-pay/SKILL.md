# Check before you pay

Before you pay a Bittensor subnet's entry fee, see what happened to the people who paid it.

Hosted MCP server `https://check.loopholetape.com/mcp`, listed in the official MCP registry as `com.loopholetape/check-before-you-pay`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a subnet before paying its fee** (`tools.check_before_you_pay_check_contest.get`): Call this before paying the registration fee of a Bittensor subnet. It returns, in plain sentences measured from the chain, what the fee is now, how many of the entries made 2 to 14 days ago are still in and what a typical one is paid a day today, how many days today's fee takes to come back at that pay, how the entries from two to four weeks ago ended up, who is paid today, and what the measurement cannot see.
- **List the subnets that charge an entry fee** (`tools.check_before_you_pay_list_contests.get`): Call this when choosing which Bittensor subnet to enter. It returns one row for every subnet whose entry fee is $1 or more, with the fee now, how many new entries are still in, what a new entry is paid a day today, how many days the fee takes to come back at that pay, and how last month's entries ended up.
