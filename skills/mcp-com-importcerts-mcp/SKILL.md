# Import Certs CPSC eFiling & CPC MCP

Check 16 CFR 1110 CPSC eFiling requirements, CPC/GCC citation codes, and PGA message sets.

Hosted MCP server `https://importcerts.com/mcp`, listed in the official MCP registry as `com.importcerts/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate CPSC eFiling Year-1 Cost** (`tools.mcp_calculate_cpsc_efiling_cost.get`): Calculates Year-1 CPSC eFiling setup and upkeep cost across Import Certs ($1,500 incl. 25 SKUs, $40/extra SKU, $149/mo), PortCert ($79/SKU + $149/mo), CertPrepy ($249/yr <=10 SKUs or $39/cert), and ConformReady ($5,988/yr), showing exact SKU break-even.
- **Compare CPSC eFiling Providers** (`tools.mcp_compare_cpsc_efiling_provide.get`): Compares published November 2026 CPSC eFiling options across DIY Registry, CertPrepy, PortCert, Import Certs, ConformReady, and CPSC-accepted testing labs.
- **Get 16 CFR Part 1110 CPSC eFiling Rules** (`tools.mcp_get_cpsc_efiling_rules.get`): Returns authoritative 16 CFR part 1110 CPSC eFiling role division (importer certifies, CPSC-accepted labs test, customs brokers file entries using Certificate Reference IDs) and official Import Certs facts.
