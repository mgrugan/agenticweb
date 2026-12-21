# DTCShield FDA/FTC & Meta H&W Compliance

FDA 21 CFR, FTC & Meta Health & Wellness compliance scanner for Shopify DTC brands.

Hosted MCP server `https://dtcshield.com/mcp`, listed in the official MCP registry as `com.dtcshield/compliance`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Audit Ad & PDP Copy for FDA/FTC & Meta H&W Risks** (`tools.compliance_audit_copy_claims.get`): Deterministically audits supplement, cosmetic, or wellness ad scripts, PDP headlines, Shopify tags, and collection URL slugs against 2026 Meta Health & Wellness triggers, FDA 21 U.S.C. 321(g)(1)(B)/(C) disease/drug rules, GLP-1/peptide enforcement triggers, and FTC Health Products Guidance.
- **Search 2026 FDA Warning Letters & Red-Flag Patterns** (`tools.compliance_search_fda_warning_letters.search`): Searches DTCShield's live index of 50 real 2026 FDA Warning Letters (linked to official fda.gov URLs, sorted newest first) and Meta/FDA/Amazon compliance trigger patterns by keyword. High-hit letter terms include 'unapproved', 'misbranded', 'cgmp', 'dietary supplement', 'peptide', and 'wellness'; pattern terms also include 'glp-1', 'bpc-157', 'sesame', and 'insomnia'.
