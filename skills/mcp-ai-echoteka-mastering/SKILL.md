# Echoteka - audio mastering for AI songs

Mastering for AI songs and short video: podcast to captioned clips, idea to video, task planning.

Hosted MCP server `https://echoteka.ai/mcp`, listed in the official MCP registry as `ai.echoteka/mastering`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this server and its rules** (`media.mastering_get_service_info.get`): Purpose: returns this service's profile: what each tool does, the daily allowance, what one credit covers and links to the written rules. Input: none. Output: a JSON manifest (endpoints, presets, limits, policies). Side effects: none, read-only, no cost. Use it once for a general overview of the service; for the caller's own balance and daily runs use check_limits, and for the preset keys use list_presets.
- **Preset catalogue with loudness targets** (`media.mastering_list_presets.get`): Purpose: lists every mastering preset with its target loudness in LUFS. Input: none. Output: presets (key, target_lufs) and a count. The keys are the only style values master_track and batch_master accept. Side effects: none, read-only. To audition two to six presets on your own track, use preview_styles; for the full service manifest, use get_service_info.
- **Remaining daily runs and credits** (`media.mastering_check_limits.get`): Purpose: snapshot of the caller's standing before a job. Input: none. Output: credits on hand, daily runs still open and when they reset, the largest file accepted per upload (also for this channel), whether advanced modules are unlocked and how long results are kept. Side effects: none, read-only, no cost; it does not use a daily run or a credit. Use it before master_track, batch_master or clean_ai_trace to see whether a run is available; for a general description of the service use get_service_info.
