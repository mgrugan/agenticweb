# Sevana Voice Quality

Voice quality analysis: PVQA and AQuA MOS for WAV files, VoIP call analysis for PCAPs

Hosted MCP server `https://mcp.sevana.biz/mcp`, listed in the official MCP registry as `biz.sevana/voice-quality`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List jobs** (`tools.voice_quality_list_jobs.get`): Your analysis jobs from the last hour, newest first.
- **Server, limits and quota** (`tools.voice_quality_server_info.get`): Analyzer versions, your tier (free or API key), your limits and how many analyses you have left.
