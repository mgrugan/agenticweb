# Fox River Press

Read-only Fox River Press tools: credit, courts, EV charging, winter, Home Assistant, air, code.

Hosted MCP server `https://foxriverpress.com/mcp`, listed in the official MCP registry as `com.foxriverpress/press`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the sites** (`developer.press_list_sites.get`): Every site Fox River Press publishes: what it is for, how its pages are made and checked, and what it holds.
- **List the datasets** (`developer.press_list_datasets.get`): The open datasets behind the sites' tools, each with its version, row count, license and download links.
- **Look up a federal credit deadline** (`developer.press_credit_deadlines.get`): Federal deadlines in U.S. consumer credit (disputes, debt validation, freezes, fraud alerts, reporting periods), each with the statute or rule that sets it and the guide that explains it. Filter by a word or phrase.
- **Find a state's official court records search** (`developer.press_court_records_search.search`): The official online court case search for a U.S. state or the District of Columbia: who runs it, what a member of the public can find there, and what it costs, each fact with the court page it was read from and the day it was read. Give a state's name or two-letter code, or omit it for every state. Federal cases are on PACER, not here.
- **Find a state's home EV charger rebates** (`developer.press_charger_rebates.get`): Programs that help pay for a home EV charger in a U.S. state or the District of Columbia: the state's own programs and those of its largest electric utilities that have been checked so far, each with the program, who runs it, the amount, who qualifies, its status (open, waitlist or closed), its end date when stated, and where to apply, read from an official page on the day given. A state or utility with no program names the page that was checked; a utility that funds a statewide program names it. Tax credits are not included. Give a state's name or two-letter code, or omit it for every state.
- **Estimate home EV charging** (`developer.press_home_charging_estimate.get`): What a home circuit delivers to an electric car and what it costs: charger amps on a breaker by the 80 percent rule, kilowatts, miles of range per hour, cost per mile, monthly cost and the gas price at which a gas car costs the same per mile. Every assumption has a stated default and can be replaced.
