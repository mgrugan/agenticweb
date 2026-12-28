# ShortageProof | FDA Drug Shortages

Check FDA drug shortages, screen formulary NDCs and track status changes with SHA-256 evidence.

Hosted MCP server `https://shortageproof.netlify.app/mcp`, listed in the official MCP registry as `app.netlify.shortageproof/fda-drug-shortages`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search FDA drug shortages** (`tools.fda_drug_shortages_search_drug_shortages.search`): Search US openFDA drug shortage entries by name, therapeutic category, package or product NDC, dosage form, status or update date. Includes NDC Directory metadata. Not for medical decisions.
- **Get FDA shortage status changes** (`tools.fda_drug_shortages_get_shortage_status_changes.get`): Find recent FDA postings, revisions, resolutions and planned discontinuations, newest update_date first. Latest record state only, not a historical transition log.
