# com.ksaworks/goldseam

The U.S. Marketplace of Learning2Earning Opportunity | Sourced checklists, progress, prior learning

Hosted MCP server `https://goldseam.ksaworks.com/mcp`, listed in the official MCP registry as `com.ksaworks/goldseam`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Certifications** (`shopping.goldseam_search_certifications.search`): Which certification is this prose name? Start here for any plain question — a trade, field, job, skill, or company in everyday words. Returns candidates with ids, issuers, and source basis — candidates rather than a single guess when the name is ambiguous; the ids feed the other certification tools.
- **Get Certification** (`shopping.goldseam_get_certification.get`): Everything held about one certification: issuer and issuer domain, occupations served, exam and renewal requirements, education-or-experience routes, Credential Engine registry identity where held, and the basis and source URL for the claim.
- **Certifications for Occupation** (`shopping.goldseam_certifications_for_occupatio.get`): What certifications serve this occupation? SOC-keyed lookup (dashed SOC accepted with or without the O*NET .00 suffix).
- **Occupations for Certification** (`shopping.goldseam_occupations_for_certificatio.get`): What occupations does this certification serve?
- **Related Certifications** (`shopping.goldseam_related_certifications.get`): What else serves the same occupation? Traverses on SOC only — a certification sharing solely an instructional program (CIP) is not related (contract § 4).
- **Certifications for Program** (`shopping.goldseam_certifications_for_program.get`): Broad academic cross-reference by instructional program (CIP). A deliberately broader, lower-precision question than an occupation lookup — never its peer (contract § 4).
