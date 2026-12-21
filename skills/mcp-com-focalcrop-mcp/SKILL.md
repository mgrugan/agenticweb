# FocalCrop MCP Server

Compare 16mm-200mm camera lenses, f/1.2-f/11 depth of field, and Full-Frame vs APS-C vs Micro Four.

Hosted MCP server `https://focalcrop.com/mcp`, listed in the official MCP registry as `com.focalcrop/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List All 6 Camera Sensor Formats & Zeiss CoC Values** (`tools.mcp_list_sensor_formats.get`): Return all 6 supported camera sensor formats (Medium Format 44x33, 35mm Full Frame, APS-C 1.5x, Canon APS-C 1.6x, Micro Four Thirds 2.0x, and 1-Inch 2.73x) with exact millimeter dimensions, crop factor, Circle of Confusion (mm), EV noise delta, native mounts, and walk-away advice. Read-only.
- **Search 25 Benchmarked Camera Lenses** (`tools.mcp_search_lenses.search`): Filter the 25-lens FocalCrop optical catalog by mount (Sony E, Canon RF, Canon RF-S, Nikon Z, Fujifilm X, Fujifilm G, Leica M, Micro Four Thirds, 1-Inch Fixed), category (Wide, Street, Standard, Portrait, Telephoto, Pro Zoom), maximum new/used USD price, or native sensorId. Read-only.
- **Get FocalCrop Site Overview, Multilingual Hubs & Retailers** (`tools.mcp_get_site_overview.get`): Return a structured overview of FocalCrop (focalcrop.com), including the interactive browser darkroom, DE/FR/JA localized hubs, lens/sensor/comparison/field-note counts, read-only MCP endpoints, and vetted camera gear affiliate retailers. Read-only.
