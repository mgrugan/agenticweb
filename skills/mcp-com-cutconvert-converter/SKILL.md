# CutConvert

Convert subtitles, transcripts, broadcast captions (SCC/MCC/STL), EDLs, and Premiere files.

Hosted MCP server `https://cutconvert.com/api/mcp`, listed in the official MCP registry as `com.cutconvert/converter`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List supported converters** (`tools.converter_list_converters.get`): List every conversion CutConvert supports (source format, output format, and the target id to pass to convert_file).
