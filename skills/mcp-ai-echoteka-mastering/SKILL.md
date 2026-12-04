# ai.echoteka/mastering

Audio mastering for AI agents: LUFS analysis, Suno artifact cleanup, free daily master.

Hosted MCP server `https://echoteka.ai/mcp`, listed in the official MCP registry as `ai.echoteka/mastering`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this server and its rules** (`tools.mastering_get_service_info.get`): Returns this service's profile: which features run free, what one credit covers, and links to the written rules. A sensible first call in a session.
- **Preset catalogue with loudness targets** (`tools.mastering_list_presets.get`): Lists every preset with its target loudness in LUFS. The keys it returns are the only style values master_track and batch_master accept. To audition two to six of them on your own track, use preview_styles; for the full service manifest rather than presets, use get_service_info. No cost.
- **Remaining free runs and credits** (`tools.mastering_check_limits.get`): Snapshot of the caller's standing: credits on hand, free runs still open today and the moment they reset, the largest file accepted per upload, and whether advanced modules are unlocked. Check it ahead of a master request.
