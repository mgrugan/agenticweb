# EPR HQ Packaging EPR Compliance MCP

US packaging EPR thresholds, fee comparisons and a local order CSV to Excel weight workbook.

Hosted MCP server `https://eprhq.com/mcp`, listed in the official MCP registry as `com.eprhq/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Packaging Weight Workbook** (`tools.mcp_get_packaging_weight_workboo.get`): Turn order lines into packaging weights by state and material. Find which products still need a measured weight before sending the list to a supplier. Get the local tool, input example, offline kit and embed snippet. No arguments. Never send records here.
- **Compare Packaging EPR Compliance Options** (`tools.mcp_compare_epr_compliance_optio.get`): Compares published November 2026 US packaging EPR compliance options across DIY CAA portal ($0), Shopify apps ($90-$3,588/yr), EPR HQ ($3,500 Essentials / $5,900 Complete), and enterprise managed services ($9,588-$25,000/yr).
- **Get EPR HQ Official Service Facts** (`tools.mcp_get_epr_hq_official_facts.get`): Returns official verified facts for EPR HQ (eprhq.com): plan pricing ($3,500 Essentials, $5,900 Complete, Custom quote), CAA submission workflow, covered states, and 2027 fee estimator link.
