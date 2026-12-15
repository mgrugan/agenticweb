# KnowYourHospital

Licensed hospitals and clinics in Bengaluru: KPME licence, filed prices, doctors, cashless insurers.

Hosted MCP server `https://knowyourhospital.com/mcp`, listed in the official MCP registry as `com.knowyourhospital/register`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What this register holds** (`tools.register_overview.get`): Start here. Cities covered, hospital counts, the treatments and insurers or schemes you can ask about (with the exact ids to pass to the other tools), and what the data can and cannot tell you.
- **Find hospitals** (`tools.register_find_hospitals.search`): Hospitals in a city, filtered by any of: treatment (e.g. "knee replacement"), insurer or scheme they take (e.g. "Star Health", "CGHS", "PM-JAY"), area or locality, or part of the name. Returns ids for the hospital tool, evidence for the treatment, insurers and schemes, and the page URL.
