# ARADIA | sovereign & private agentic systems

On-prem Agentic AI on NVIDIA DGX. Query specs, model CapEx ROI, Purchase & join Partner Program.

Hosted MCP server `https://aradia.com/api/a2a/mcp-endpoint.php`, listed in the official MCP registry as `com.aradia/sovereign-hardware`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **query_hardware_specs** (`tools.sovereign_hardware_query_hardware_specs.search`): [PURPOSE]: Retrieves physical compute specs, VRAM limits (128GB GB10 (Spark), 748GB GB300 (Station), 1,440GB B200 Rack, 2,100GB B300 Rack (build to order)), and continuous batching concurrency limits for Aradia DGX systems. [WHEN TO USE]: Call during initial discovery to evaluate hardware sizing, VRAM fit, and multi-agent capacity. [WHEN NOT TO USE]: Do not use for financial payback modeling (use calculate_roi) or order submission (use execute_procurement_order). The b300 tier is quote-only: it is reported here but is not accepted by calculate_roi or execute_procurement_order. [SIDE EFFECTS]: 
