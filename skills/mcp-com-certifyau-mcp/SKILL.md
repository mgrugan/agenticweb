# CertifyAU — Australian AML/CTF Screening & NSW Property Compliance

AU AML/CTF (DFAT, PEPs, ASIC) & NSW building orders, licences, GURAS & warranty checks.

Hosted MCP server `https://certifyau.com/mcp`, listed in the official MCP registry as `com.certifyau/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Latest Australian AML/CTF DFAT & ASIC Compliance Pulse** (`tools.mcp_get_compliance_pulse.get`): Fetch the latest live Australian DFAT Consolidated Sanctions and ASIC Insolvency (EXAD/SOFF) counts alongside verified 2026 AUSTRAC AML/CTF statutory benchmarks (penalty unit, max civil penalties, record fines, reporting deadlines, and staggered Tranche 2 AAN evaluation dates). No API key or rate-limit credit required.
- **Normalise NSW Street Address (GURAS)** (`tools.mcp_normalise_nsw_address.get`): Standardise a free-text NSW street address into canonical NSW Spatial Services (GURAS) format with GURAS ID. Free 10/day per IP without API key; uncapped with X-API-Key.
- **Search NSW Fair Trading & SIRA Licences (Trades, Property, HBCF)** (`tools.mcp_search_nsw_licences.search`): Search live NSW Fair Trading Trades or Property registers, or NSW SIRA Home Building Compensation (HBCF) certificates via API.NSW. Free 10/day per IP without API key; uncapped with X-API-Key.
