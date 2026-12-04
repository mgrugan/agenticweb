# Hipa.ai Clinical Trials

Search recruiting US clinical trials by city, condition, phase and patient eligibility.

Hosted MCP server `https://hipa.ai/api/mcp/mcp`, listed in the official MCP registry as `ai.hipa/clinical-trials`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Data Freshness** (`search.clinical_trials_clinicaltrials_get_data_fres.get`): Returns the timestamp at which the underlying ClinicalTrials.gov dataset was last refreshed on the server. Use this to disclose the data age to end users or to decide whether to re-query for fresher results.
- **List Conditions** (`search.clinical_trials_clinicaltrials_list_conditio.get`): List the curated conditions the trial search tools filter on, with the slug to pass as `condition` (clinicaltrials_search_trials, clinicaltrials_count_trials) or in `conditions` (clinicaltrials_find_eligible_trials). Pass `query` to find a condition by name or synonym (e.g. 'lung', 'diabetes', 'NSCLC'). Ordered by how many recruiting US trials study the condition. Specialty entries (e.g. 'oncology') are roll-ups covering many conditions.
