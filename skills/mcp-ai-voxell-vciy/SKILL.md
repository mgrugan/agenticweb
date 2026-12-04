# vciy CVE & VEX Intelligence

Deterministic CVE facts, version checks, CycloneDX/OpenVEX KEV audits, and decision records.

Hosted MCP server `https://app.vciy.com/api/v1/mcp`, listed in the official MCP registry as `ai.voxell/vciy`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Crush Trivy, Grype, SARIF, or SBOM Scanner Noise** (`tools.vciy_vciy_crush_scan.get`): Evaluate Trivy, Grype, Snyk, SARIF 2.1.0, CycloneDX, OpenVEX, or CSV scanner findings against multi-authority CISA KEV, CNA, NVD, and FIRST EPSS receipts (5 free runs/hr). Returns the full category scoreboard, Vesper's verified 3-bullet executive brief, and the first 5 row rebuttals free; stages rows 6..N, fail-closed .trivyignore.yaml, and OpenVEX behind a 24h claim_url ($20/mo Practitioner).
