# Clareo Health clinical trials

Read-only search of public ClinicalTrials.gov trials, with compare, sites and eligibility.

Hosted MCP server `https://www.clareohealth.com/mcp`, listed in the official MCP registry as `com.clareohealth/clinical-trials`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search clinical trials** (`search.clinical_trials_search_clinical_trials.search`): Search public clinical trials from ClinicalTrials.gov by condition, treatment or sponsor, optionally narrowed by place (city, state, country, or a ZIP code with a radius), status, phase, sex or age. Use this first when a person wants to find trials; use get_clinical_trial when you already have an NCT ID. Each result has public registry fields and a clareohealth.com link. Results are paged: when hasMore is true, call again with page set to nextPage. Send conditions and places only, never a person's name, diagnosis history, medications or other health details. Not medical advice.
