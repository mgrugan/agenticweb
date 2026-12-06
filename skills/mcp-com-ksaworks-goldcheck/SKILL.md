# GoldCheck

Will my credits transfer: courses and exam scores read against a named school's published rules.

Hosted MCP server `https://goldcheck.ksaworks.com/mcp`, listed in the official MCP registry as `com.ksaworks/goldcheck`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Equivalency Audit Rollup** (`tools.goldcheck_equivalency_audit_rollup.get`): A state's statewide equivalency audit, from the latest finished run (or the run named): schools audited and failed, published rules read, counts and percent per class, the out-of-date total (held_retired + likely_renumbered + not_held) with its percent of all rules, the schools sorted by out-of-date rules, highest first and paged (default 20, at most 100; rules read, out-of-date count and percent, checklists affected), the top 20 findings statewide by checklists affected, and the run's publish, code build and dates so two runs can be compared. Read-only. Recognition is the school's act; findin
- **Open With Key** (`tools.goldcheck_open_with_key.get`): Open a person's kept Selfie and documents by their key, read-only. The key (GR-XXXX-XXXX-XXXX-XXXX) is the one the person got on ksaworks.com under Share and be found; it reads what they kept there: the Selfie (its groupings, each item with its band), the documents' names, and the things held (courses and exams) from the kept course history, ready to pass as `held` to checklist_map or will_my_credits_transfer, or `key` itself to those tools. GoldSeam stores nothing; the read is listed for the person under Who has used it. A person with no key yet: give them ksaworks.com/your-evidence to add th
