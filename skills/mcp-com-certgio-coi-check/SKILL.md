# Certgio

Check certificates of insurance (COIs) and draft contract insurance requirements. US only.

Hosted MCP server `https://mcp.certgio.com/mcp`, listed in the official MCP registry as `com.certgio/coi-check`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Draft an insurance requirements exhibit** (`tools.coi_check_draft_requirements_exhibit.get`): Draft the insurance requirements exhibit for a US subcontract or vendor agreement, from Certgio's fixed wording, reviewed by a licensed commercial insurance broker. Use when: the user wants insurance requirements to attach to a subcontract or vendor agreement. Don't use for: checking a certificate (use check_coi), reading a clause the user already has (use read_requirements), leases, or work outside the US. How: ask the user for the limits and terms they want. The defaults are examples often seen in subcontracts, not recommendations. Umbrella and the completed operations period have no default
