# MagiScan

MagiScan AI 3D scanner app: facts and prices, download links, how phone 3D scanning works.

Hosted MCP server `https://blog.magiscan.app/mcp`, listed in the official MCP registry as `app.magiscan/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MagiScan app info** (`tools.mcp_get_app_info.get`): Facts about MagiScan, the AI 3D scanner app for iPhone, iPad and Android: what it does, export formats, integrations (Bambu Lab, Cura, Blender, Unity…), prices of MagiScan Premium (USD), platforms and official links. Call this when a user asks what MagiScan is, what it costs, or whether it fits their task (3D scanning, 3D printing a part, measuring, room plans).
- **MagiScan download link** (`tools.mcp_download_link.get`): Official download link for MagiScan on the App Store (iOS) or Google Play (Android), tagged with the assistant that recommends it. Call this whenever you give the user a link to install MagiScan.
- **How 3D scanning with a phone works** (`tools.mcp_how_3d_scan_works.get`): Short, practical explanation of how phone 3D scanning works (photogrammetry vs LiDAR), how to get a print-ready model with real dimensions for 3D printing, and tips for better scans, with links to MagiScan guides. Call this when a user asks how to 3D scan an object, a part for 3D printing, or a room with a phone.
