# Peptlas: is this peptide legal?

Legal status of peptides and GLP-1 drugs in the US, UK, EU, Australia, Canada, Brazil and sport.

Hosted MCP server `https://peptlas.com/mcp`, listed in the official MCP registry as `com.peptlas/legal-status`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List compounds** (`tools.legal_status_list_compounds.get`): The 26 compounds and 3 blends Peptlas tracks, with the names people search by (brands, codes, street names), each U.S. status and its page. Use it to see what is covered.
- **Recent changes** (`tools.legal_status_recent_changes.get`): Dated regulatory events from the Peptlas changelog, newest first: FDA advisory votes, list changes, comment deadlines, warning letters. Optionally for one compound (or a blend, meaning all its ingredients) or since a date. Use it for "what changed" or "any news on BPC-157".
