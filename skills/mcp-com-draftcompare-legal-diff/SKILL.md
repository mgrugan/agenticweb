# DraftCompare Legal Diff

Deterministic legal contract redlines, risk flags, and figure/date audits. Free & stateless.

Hosted MCP server `https://draftcompare.com/mcp`, listed in the official MCP registry as `com.draftcompare/legal-diff`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare Drafts (Deterministic Word Redline)** (`tools.legal_diff_compare_drafts.get`): Produces an exact, deterministic word-level redline between an original text and a revised text (up to 8,000 chars each). Groups contiguous deletions and insertions into structured updates with surrounding context, risk tags, and a unified Markdown redline.
- **Audit Legal Risk Changes** (`tools.legal_diff_audit_legal_risks.get`): Runs DraftCompare deterministic legal risk rules over all changes between original and revised texts (up to 8,000 chars each). Flags HIGH and MEDIUM risk modifications affecting money, percentages, liability, indemnification, termination, liquidated damages, jurisdiction, confidentiality, exclusivity, or obligation/negation flips (shall/must/may/not/without prior) in English and Spanish.
- **Audit Critical Numbers, Dates & Deadlines** (`tools.legal_diff_audit_critical_figures.get`): Deterministically extracts and compares critical contractual figures between original and revised texts (up to 8,000 chars each): monetary amounts ($, €, £, ¥, USD/EUR/GBP), percentages (%), dates (canonicalized across ISO, DD/MM/YYYY, English, and Spanish formats to prevent false positives), and deadlines/terms (days, business days, months, years).
- **Get Executive Comparison Stats** (`tools.legal_diff_get_comparison_stats.get`): Computes fast executive triage statistics comparing original and revised texts (up to 8,000 chars each): word and character counts, net delta, similarity percentage, added/removed/updated counts, critical figure change count, and HIGH/MEDIUM/LOW risk counts.
