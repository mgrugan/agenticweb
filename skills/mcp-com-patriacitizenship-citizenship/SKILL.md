# Patria Citizenship

Italian citizenship by descent: eligibility check, documents, cost and timeline, free case review.

Hosted MCP server `https://patriacitizenship.com/mcp`, listed in the official MCP registry as `com.patriacitizenship/citizenship`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Patria Citizenship** (`tools.citizenship_get_overview.get`): Facts about Italian citizenship by descent as Patria Citizenship handles it: who qualifies, dual citizenship, timeline, cost, what we do, and the main pages.
- **Frequently asked questions** (`tools.citizenship_get_faq.get`): Our public answers to common questions about Italian citizenship by descent (documents, travel, dual citizenship, timeline, cost, family situations). Pass the person's question to get the closest answers, or leave it empty for the full list.
- **Check Italian citizenship eligibility** (`tools.citizenship_check_eligibility.get`): Quick read of whether a family line qualifies for Italian citizenship by descent under the law after the 2025 reform: which generation the Italian-born ancestor is, and when they became a U.S. citizen, if ever. Gives the same preliminary read as the eligibility check on https://patriacitizenship.com/check, plus the facts still missing, anything that closes the route, and the first documents to gather. Ask the person for each answer; use "not_sure" when they don't know. The result is preliminary: our team confirms every case.
- **Document checklist** (`tools.citizenship_get_document_checklist.get`): The documents a Italian citizenship by descent case needs, as Patria Citizenship publishes them: civil records for the family line, proof of the ancestor's status, apostilles and translations, and who obtains what. Pass the ancestor's generation to see how many people in the line need records.
- **Cost and timeline** (`tools.citizenship_estimate_cost_timeline.get`): Patria Citizenship's published cost and timeline for a Italian citizenship by descent case: the fee for the case, government fees and pass-through costs, and how long each stage takes. The exact quote follows the free eligibility review.
- **Where the ancestor's records are** (`tools.citizenship_find_records.search`): Where the records of a Italian ancestor are usually kept (archives, civil registries, naturalization records) and how they are obtained, as Patria Citizenship describes it.
