# Amino Desk

Evidence-graded reference on peptides and GLP-1 drugs: legal status, evidence, dosing, safety, cost.

Hosted MCP server `https://aminodesk.com/mcp`, listed in the official MCP registry as `com.aminodesk/amino-desk`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Amino Desk** (`tools.amino_desk_search.search`): Search Amino Desk's published pages on peptides and GLP-1 medications: compound entries, comparisons, guides, costs and legal status. Returns titles, URLs and snippets. Also finds brand names and seller code names mentioned on the site.
- **List compounds** (`tools.amino_desk_list_compounds.get`): List the compounds Amino Desk covers, with evidence grade (A strongest to D weakest), US legal status and a one-line summary. All filters are optional.
