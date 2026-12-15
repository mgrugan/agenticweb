# CRA for Devices EU Compliance MCP

EU CRA device guidance and a local CycloneDX and SPDX release comparison workbook.

Hosted MCP server `https://crafordevices.com/mcp`, listed in the official MCP registry as `com.crafordevices/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get SBOM Release Review Workbook** (`tools.mcp_get_sbom_release_workbook.get`): Compare two software bills of materials, spot missing version, supplier and license fields, and export an Excel action list by supplier. A single file works for inventory review. Get the local tool, input example, offline kit and embed snippet. No arguments. Never send records here.
- **Classify EU CRA Connected Device** (`tools.mcp_classify_cra_device.get`): Looks up connected hardware or software in CRA for Devices' 86-row Regulation (EU) 2024/2847 product matrix, returning CRA class (Default, Class I, Class II, Critical, or Excluded), legal basis, self-assessment rule, notified body need, and requested harmonised standard.
- **Lookup EU CRA Harmonised Standards** (`tools.mcp_lookup_cra_standards.search`): Searches all 41 European harmonised standards requested under Commission Implementing Decision C(2026) 7861 (CRA for Devices Harmonised Standards Tracker 2026.11) by keyword, product class, or deadline (2026-11-30, 2027-01-31, 2027-10-30).
- **Compare EU CRA Compliance Providers** (`tools.mcp_compare_cra_providers.get`): Filters and compares the 57 EU CRA compliance firms tracked by CRA for Devices (assessment consultancies, test labs, SBOM/firmware software platforms, and Article 18 EU authorised representatives) with verified published prices and source URLs.
- **Calculate EU CRA Deadlines and Fine Ceilings** (`tools.mcp_calculate_cra_deadlines_and.get`): Computes exact days remaining to EU CRA regulatory milestones (30 Nov 2026, 11 Dec 2026, 31 Jan 2027, 30 Oct 2027, 11 Dec 2027), Article 64(2)-(4) fine ceilings from annual worldwide turnover in EUR, and Article 14 ENISA reporting deadlines (24h, 72h, 14d) from an awareness timestamp.
- **Get Non-EU Device Maker CRA Guide** (`tools.mcp_get_non_eu_maker_guide.get`): Returns Regulation (EU) 2024/2847 territorial rules, local IoT law overlap, Article 34 MRA status, and EU importer vs Article 18 authorised representative guidance for US, UK, Taiwan, Japan, China, or South Korea device makers.
