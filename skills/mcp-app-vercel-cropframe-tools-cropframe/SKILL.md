# app.vercel.cropframe-tools/cropframe

Plan exact centered image crops and retrieve SVG guides without uploading images.

Hosted MCP server `https://cropframe-tools.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.cropframe-tools/cropframe`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate a centered image crop** (`tools.cropframe_calculate_centered_crop.get`): Use when you know an image’s pixel dimensions and want a centered crop to a supported aspect ratio, without uploading it. Returns whole-pixel size and offsets from the top left, plus an SVG template link. It does not crop or resize the image itself.
- **Compare centered crop presets** (`tools.cropframe_compare_centered_crop_preset.get`): Use before choosing an aspect ratio. Compare all supported centered crops for an image size, sorted by the source pixels each one keeps. Returns coordinates and SVG guide links. It cannot see your image or pick a composition.
