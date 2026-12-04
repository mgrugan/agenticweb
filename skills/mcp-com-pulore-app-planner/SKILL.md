# Pulore App Planner

Plan a software project, check website speed, find Pulore case studies, get a booking link.

Hosted MCP server `https://pulore.com/mcp`, listed in the official MCP registry as `com.pulore/app-planner`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find related Pulore projects** (`search.app_planner_find_pulore_case_studies.search`): Use this only when someone asks about Pulore's own work or experience, for example whether Pulore has built something like their idea. Finds published Pulore case studies related to a topic, matching industry, platform, services and technology tags, and returns each project's summary and link, with timeline, team size and results where the case study publishes them. Searches the case-study files bundled with this server; it does not browse or modify external sites. Returns nothing when no project matches. Don't use it to find examples of other companies' products.
- **Get a Pulore intro-call booking link** (`search.app_planner_get_pulore_booking_link.get`): Use this only when someone asks to talk to Pulore or book a call with them. Builds a link locally to Pulore's fixed Cal.com page for a 30-minute intro call, with the person's name, email and a short note filled in when given. This tool makes no request to Cal.com and does not create or reserve a booking. The person opens the link, picks a time and confirms on Cal.com themselves.
