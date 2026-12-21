# Greencyclepedia

Read-only cannabis compound, receptor, body map and evidence data, every value sourced.

Hosted MCP server `https://greencyclepedia.com/mcp`, listed in the official MCP registry as `com.greencyclepedia/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Greencyclepedia** (`places.mcp_search.search`): Use when you do not know the exact name or id, or want to see what Greencyclepedia holds on a topic. Search all of Greencyclepedia by any name: cannabis compounds (THC, CBD, CBG, terpenes, flavonoids), receptors and enzymes (CB1, CB2, TRPV1, 5-HT1A, FAAH), medical conditions with an evidence grade (epilepsy, chronic pain, sleep) and registered clinical trials. Returns results with id, title and url; pass an id to fetch for the full sourced record. Educational reference, not medical advice. Example arguments: {"query":"cannabidiol"}.
- **List registered trials** (`places.mcp_list_trials.get`): Use when asked about clinical trials. Registered trials from the Greencyclepedia snapshot of ClinicalTrials.gov (trials whose intervention is named cannabis, a cannabinoid, cannabidiol, THC or a related medicine): identifier, title, status, phase, enrolment, conditions, countries, start date, the Greencyclepedia compounds involved and the registry link, newest snapshot first. Intervention names that state an amount are left out. Titles are third party text. Educational reference, not medical advice. Example arguments: {"query":"epilepsy","limit":5}.
