# DepthCarve — 16-Bit CNC & Laser Relief Depth Map MCP

True 16-bit CNC & fiber/CO2 laser relief depth-map generator, presets & scrap ROI over OAuth 2.1.

Hosted MCP server `https://depthcarve.com/api/mcp`, listed in the official MCP registry as `com.depthcarve/depthcarve-mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate CNC & Laser Scrap Payback ROI** (`places.depthcarve_mcp_estimate_cnc_scrap_roi.get`): 0-credit public tool (no auth required). Calculates monthly and annual physical blank + machine-rework waste caused by 8-bit depth-map banding/stair-stepping versus true 16-bit PNG & watertight STL exports, and computes single-blank payback across DepthCarve non-expiring Shop packs ($39/$79/$149) and the $79/mo Production API plan.
- **Get CNC & Laser 16-Bit Depth Preset** (`places.depthcarve_mcp_get_machine_depth_preset.get`): 0-credit public tool (no auth required). Returns true 16-bit grayscale & watertight STL depth-map tolerances, recommended pass counts, stepover/line-interval, and bit or laser frequency guidance for major CNC routers and fiber/CO2 lasers.
