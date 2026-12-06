# Absolute Best Air

HVAC facts for Absolute Best Air in Henry County and South Metro Atlanta.

Hosted MCP server `https://www.absolutebestair.com/api/mcp`, listed in the official MCP registry as `com.absolutebestair/hvac`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`tools.hvac_get_company_info.get`): Public company identity, hours, service area and payment methods.
- **get_services** (`tools.hvac_get_services.get`): Complete shared flat-rate repair catalog with descriptions, plus public service offerings.
- **get_current_offers** (`tools.hvac_get_current_offers.get`): Standing diagnostic policy and links for financing and ABA Home+ membership; no invented rates or eligibility guarantees.
- **get_recent_completions** (`tools.hvac_get_recent_completions.get`): Recent public completed jobs, optionally by city. Returns only public job category, city, state, date and ID.
- **get_technician_credentials** (`tools.hvac_get_technician_credentials.get`): Professional credentials, verified BBB accreditation and active dealer authorizations, plus published dealer awards. Unverified technician counts are explicitly unknown.
