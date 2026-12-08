# Go-To Local Missed-Call Calculator

Estimate what missed calls cost a local service business each month, with the formula shown.

Hosted MCP server `https://gotolocalai.com/mcp`, listed in the official MCP registry as `com.gotolocalai/missed-call-calculator`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Missed-call cost estimate** (`tools.missed_call_calculat_missed_call_cost.get`): Estimates what missed calls may be costing a local service business each month, using the same formula as the free calculator at https://gotolocalai.com/missed-call-calculator: missed calls a week x 4.33 weeks a month x (share of answered calls that become jobs / 100) x average job value. It is plain arithmetic on the three numbers you give it, so there is no data to go stale, and the result is a rough estimate, not a forecast. Inputs: missed_calls_per_week, avg_job_value (US dollars) and close_rate (a percent: 40 means 40%). Source: Go-To Local, https://gotolocalai.com.
- **What is an AI employee?** (`tools.missed_call_calculat_what_is_an_ai_employee.get`): Explains what an AI employee is at Go-To Local, a Denver company that builds and runs AI employees for local service businesses in Colorado, North Carolina and South Carolina: the five employees, the two jobs they fall under (answer every customer, and reach out to new customers) and where each stands today, the founding pilot price, what the company says it will not do, and that an AI employee tells callers at the start that it is an AI assistant. The text is taken from the Go-To Local website (https://gotolocalai.com/employees) and reflects the site as of its last deploy. No input.
