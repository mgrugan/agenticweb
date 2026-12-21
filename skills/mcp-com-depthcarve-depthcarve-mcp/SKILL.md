# DepthCarve — 16-Bit CNC & Laser Relief Depth Map MCP Server

True 16-bit CNC & fiber/CO2 laser relief depth maps, machine presets, and scrap ROI via OAuth 2.1.

Hosted MCP server `https://depthcarve.com/api/mcp`, listed in the official MCP registry as `com.depthcarve/depthcarve-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate CNC & Laser Scrap Payback ROI** (`places.depthcarve_mcp_estimate_cnc_scrap_roi.get`): 0-credit public tool (no auth required). Calculates monthly and annual physical blank + machine-rework waste caused by 8-bit depth-map banding/stair-stepping versus true 16-bit PNG & watertight STL exports, and computes single-blank payback across DepthCarve non-expiring Shop packs ($39/$79/$149) and the $79/mo Production API plan.
- **Get CNC & Laser 16-Bit Depth Preset** (`places.depthcarve_mcp_get_machine_depth_preset.get`): 0-credit public tool (no auth required). Returns true 16-bit grayscale & watertight STL depth-map tolerances, recommended pass counts, stepover/line-interval, and bit or laser frequency guidance for major CNC routers and fiber/CO2 lasers.
- **Plan B2B Batch Relief Credit & Annual Quote** (`places.depthcarve_mcp_plan_batch_relief_quote.get`): 0-credit public tool (no auth required). Calculates credit budget for a CNC/laser relief batch and compares never-expiring Pay-Once Shop Packs ($39/$79/$149) against Annual Credits-Upfront B2B plans ($499/$799/$1,299/yr with API keys, Remote MCP, PO/VAT invoice PDF, and WeChat Pay).
