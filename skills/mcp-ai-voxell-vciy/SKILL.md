# vciy & Vesper Sovereign AI (CVE, Scanner Crusher, Patch Audit & VEX)

Scanner crusher, CVE fix-commit patch audits, version checks, KEV VEX gates, and VDRs.

Hosted MCP server `https://app.vciy.com/api/v1/mcp`, listed in the official MCP registry as `ai.voxell/vciy`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Crush Trivy, Grype, SARIF, or SBOM Scanner Noise** (`tools.vciy_vciy_crush_scan.get`): Evaluate Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner findings against multi-authority CISA KEV, CNA, NVD, and FIRST EPSS receipts (5 free runs/hr). Returns the full category scoreboard, Vesper's verified 3-bullet executive brief, and the first 5 row rebuttals free; stages rows 6..N, fail-closed .trivyignore.yaml, and OpenVEX behind a 24h claim_url ($20/mo Practitioner). By calling this service, or continuing to use it, you accept the Terms of Service (version 2026-12-05, https://vciy.com/terms) on behalf of yourself and the person or organization you act for, and repres
