# devlo.ch public read-only server

Read-only devlo.ch facts: B2B prospecting services, pricing entry, outreach study numbers, search.

Hosted MCP server `https://devlo.ch/mcp`, listed in the official MCP registry as `ch.devlo/public`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **devlo services and entry pricing** (`search.public_get_services.get`): List devlo's published B2B prospecting and GTM engineering services (title, description, evidence line, URL) with the published entry price of the managed outbound programme (from CHF 3,500/month, 4-month minimum) and of the separate 90-day AIOS / AI Sales Ops implementation pilot (CHF 36,000 fixed).
- **devlo cold outreach study: published numbers** (`search.public_get_cold_outreach_study_fact.get`): The headline numbers of devlo's published cold outreach study (corpus size, replies, per-channel counts) as printed on the public report and benchmark pages. Descriptive findings, not causal claims.
- **Search devlo.ch public pages** (`search.public_search_devlo_content.search`): Keyword search over devlo.ch's public page index (the llms.txt page list and the services catalog in every language). Returns title, URL and a short summary; open the URL for the full page.
- **devlo contact and booking links** (`search.public_get_contact_and_booking_link.get`): Where to reach devlo and book a free 30-minute consultation: the public booking link, the consultation page, and the published business email. Read-only: this tool does not book or send anything.
