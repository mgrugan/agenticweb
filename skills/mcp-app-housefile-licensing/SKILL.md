# HouseFile UK property licensing checker

Checks whether a property in England is in a council's selective or HMO licensing scheme

Hosted MCP server `https://www.housefile.app/mcp`, listed in the official MCP registry as `app.housefile/licensing`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Upcoming licensing changes** (`tools.licensing_upcoming_licensing_changes.get`): What’s coming: schemes proposed or starting soon, and recent changes to schemes in HouseFile’s records (started, ended, fee, dates or area changed), newest first. Optionally for one council, and for a number of months ahead and back (6 by default, at most 24). For all councils the lists stop at the 15 soonest schemes and the 10 latest changes, with the totals; ask for one council to see all of its own.
- **Which councils are covered** (`tools.licensing_licensing_coverage.get`): Which councils HouseFile’s records cover: each council with published schemes, with how many, how many are in force and when they were last verified, and the councils checked and found to run none. Use it to tell the user honestly whether their area is covered, and list_council_schemes for one council’s detail.
