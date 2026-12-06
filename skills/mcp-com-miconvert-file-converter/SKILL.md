# MiConvert File Converter

Convert files by URL: OFD→PDF, 3D/CAD (STEP, STL, GLB), images, audio, video, documents.

Hosted MCP server `https://miconvert.com/mcp`, listed in the official MCP registry as `com.miconvert/file-converter`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List supported formats** (`media.file_converter_list_supported_formats.get`): List the formats MiConvert converts between. With `from`, returns the target formats for that source format; without it, returns every source format. Use it to check that a conversion exists before calling convert_file.
