# Allied Interconnect Connector Catalog & Calculators

Read-only, zero-auth MCP server (15 tools) for pre-production non-PRC UAV XT30-AS150U connectors.

Hosted MCP server `https://alliedinterconnect.com/mcp`, listed in the official MCP registry as `com.alliedinterconnect/catalog-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Catalog SKU Directory** (`shopping.catalog_mcp_list_skus.get`): Return the full 12-SKU Allied Interconnect pre-production catalog (plus CUSTOM descriptor), connector families, reservation tracks, and pre-launch tooling allocation pool status.
- **Dual-Tier Illustrative Pricing Band** (`shopping.catalog_mcp_estimate_target_band.get`): Compute an illustrative, non-binding target unit and annual pricing band pending live supplier RFQs for any of the 12 core SKUs.
- **Procurement & Trade Compliance Matrix** (`shopping.catalog_mcp_get_compliance_matrix.get`): Return how each buying rule treats a passive connector: NDAA FY2020 Sec. 848, ASDA, DCMA US-X Blue UAS, TAA, BAA, DFARS 252.225-7009, FTC Made in USA, and the False Claims Act. sources quotes each rule with its link and check date, and is empty where no document has been opened. A row that starts with Planned rests on documents_needed, none of which exist yet.
- **Program & Registration Status** (`shopping.catalog_mcp_get_program_status.get`): Return Allied Interconnect's pre-production state, the seven program gates and which are closed, the evidence behind each claim (target, quoted, measured, or lab tested), headquarters city, founder attribution, and UNSET pre-registration identifier fields.
- **52-Row Legacy BOM Cross-Reference** (`shopping.catalog_mcp_lookup_cross_reference.search`): Search the 52-row legacy-to-Allied connector BOM cross-reference mapping XT, MR, MT, AS150U, QS8-S, XT120, PCB, and panel-mount part codes to Allied AI-US-* (USA-Made) and AI-TW-* (Taiwan TAA) ordering SKUs and orthographic blueprints.
- **DC Voltage Drop & Wire AWG Calculator** (`shopping.catalog_mcp_calculate_voltage_drop.get`): Estimate DC wire-harness and mated-connector reference voltage drop, resistance, I^2*R heat loss, and the lightest AWG (6-20) that meets the drop target and fits the connector's solder cup, using IEC 60028 annealed copper (rho_20 = 1.7241e-8 ohm*m, alpha = 0.00393 /C).
