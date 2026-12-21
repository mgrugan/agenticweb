# Tapely

Transcribe audio and video to text with timestamps, speaker labels and SRT/VTT subtitles.

Hosted MCP server `https://tapely.ai/mcp`, listed in the official MCP registry as `ai.tapely/transcribe`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check remaining free minutes** (`media.transcribe_get_quota.get`): How many free transcription minutes are left today for this IP, and the limits. Free guest limits, per IP address this request comes from (yours with local clients; shared on hosted clients such as claude.ai): 30 minutes of audio per day (each file rounded up to whole minutes; resets 00:00 UTC), up to 30 minutes per file, files up to 500 MB, 10 new transcriptions per hour, 2 at a time.
