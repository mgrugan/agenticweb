# Ontarent: Ontario landlord calculators

Ontario landlord calculators: rent increases, N4 dates, deposit interest and late rent. No sign-in.

Hosted MCP server `https://connect.ontarent.ca/mcp`, listed in the official MCP registry as `ca.ontarent/landlord-calculators`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ontario rent control exemption** (`tools.landlord_calculators_check_rent_control_exemption.get`): Checks whether an Ontario rental unit looks exempt from the yearly rent increase limit, which depends on whether it was first lived in after November 15, 2018. Returns the next question when an answer is missing.
