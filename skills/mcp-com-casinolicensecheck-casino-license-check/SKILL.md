# Casino License Check

Check casino licences in official gambling registers: status, holder, number, regulator warnings.

Hosted MCP server `https://casinolicensecheck.com/mcp`, listed in the official MCP registry as `com.casinolicensecheck/casino-license-check`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Newly licensed casino sites** (`tools.casino_license_check_list_new_casinos.get`): Lists casino and betting web addresses that appeared in an official register for the first time in recent weeks.
- **Registers covered** (`tools.casino_license_check_list_registers.get`): Lists every official register read by Casino License Check, with the number of records and the date it was last read.
