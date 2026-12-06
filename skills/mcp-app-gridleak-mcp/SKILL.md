# Gridleak

Real guitar amps, their circuits and modeler presets for Quad Cortex, Axe-Fx, FM3, FM9 and Helix.

Hosted MCP server `https://api.gridleak.app/mcp`, listed in the official MCP registry as `app.gridleak/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search presets** (`tools.mcp_search_presets.search`): Search the Gridleak guitar amp preset library. Returns matching presets with manufacturer, model, device, and confidence information. Excludes experimental and AI-generated presets by default. Each preset is built from the amp's own schematic for Quad Cortex, Axe-Fx II, Axe-Fx III, FM3, FM9 and Helix.
- **List amp makers** (`tools.mcp_list_manufacturers.get`): List guitar amp manufacturers in the Gridleak library, sorted by unique amp count descending. Useful for discovering what brands are available.
- **List modelers** (`tools.mcp_list_devices.get`): List the 15 modelers with a guide on gridleak.app/devices (Neural DSP Quad Cortex and Nano Cortex; Line 6 Helix Floor, LT, Rack, Stadium, Stadium XL, HX Stomp, HX Stomp XL, HX Effects, HX One; Fractal Audio Axe-Fx III, Axe-Fx II, FM9, FM3). Each entry has the modeler slug, name, maker, whether Gridleak installs presets on it from the browser, the device id used to filter presets, firmware covered, and the URL of each guide chapter (overview, presets, setup, learn, reference, models, fixes).
