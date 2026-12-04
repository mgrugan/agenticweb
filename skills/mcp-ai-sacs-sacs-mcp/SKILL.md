# SACS.ai MCP — California School District Financial Data

SACS California school finance: public district financial data, CDE filings, comparisons, briefings.

Hosted MCP server `https://mcp.sacs.ai/mcp`, listed in the official MCP registry as `ai.sacs/sacs-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **sacs_search_districts** (`finance.sacs_mcp_sacs_search_districts.search`): Search current public California districts by name, 7-digit LEA, or 14-digit CDS. Omit query or pass an empty string to browse all current districts. Follow page.next_offset while page.has_more is true; pages contain at most 50 rows.
- **sacs_explain_code** (`finance.sacs_mcp_sacs_explain_code.get`): Explain current public fund, resource, goal, function, or object codes.
- **sacs_search_csam** (`finance.sacs_mcp_sacs_search_csam.search`): Search California School Accounting Manual (CSAM 2024) by keywords and topic, procedure number or a returned chunk_id. Use chunk_id with direction=previous or next and limit (1–10) to read adjacent source chunks within the same procedure; navigation.continuation supplies the next request. Results include extracted text plus Markdown with conservative code-definition/journal tables, topic path, procedure revision, printed/PDF page and a CDE PDF citation. All non-stopword keywords must match; topic filters heading words. Use short accounting terms rather than a long question. Read citations for 
- **sacs_get_csam_related** (`finance.sacs_mcp_sacs_get_csam_related.get`): Retrieve related CSAM 2024 sections/content using its source-evidenced knowledge graph. Start with a procedure number, a chunk_id from sacs_search_csam, a returned node_id, or short heading/code/glossary keywords (exactly one selector). Defaults to explicit references in both directions. Choose relations contains/in_procedure for hierarchy, defines/mentions for code or glossary connections, within_range for numeric code membership, or next for source adjacency; depth 1–2. Every result explains its evidence path and returns at most one cited text/Markdown chunk; representative content is partia
