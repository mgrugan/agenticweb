# LUFSDeck MCP Server

Measure Integrated LUFS, True Peak dBTP, and Dynamic Range 100% locally in your browser. Verify.

Hosted MCP server `https://lufsdeck.com/mcp`, listed in the official MCP registry as `com.lufsdeck/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List All 10 Streaming, Podcast & Broadcast Loudness Targets** (`tools.mcp_list_platform_targets.get`): Return all 10 canonical LUFSDeck delivery targets with Integrated LUFS target, allowed +/- LU tolerance, maximum True Peak (dBTP), recommended Loudness Range (LRA), whether the platform boosts quiet tracks, codec headroom notes, and guide URLs. Optionally filter by category. Read-only.
- **Compare Loudness Meters, Streaming Specs & Studio Microphones** (`tools.mcp_compare_loudness_meters.get`): Return structured Winner-First comparisons from LUFSDeck (LUFSDeck vs Auphonic, LUFSDeck vs Loudness Penalty, Spotify vs Apple Music LUFS, LUFS vs RMS vs True Peak, EBU R128 vs ATSC A/85, and Shure SM7B vs Rode PodMic). Optionally filter by slug or keyword. Read-only.
- **LUFSDeck Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for LUFSDeck (lufsdeck.com). Read-only.
