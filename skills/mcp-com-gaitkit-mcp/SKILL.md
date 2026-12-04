# Gaitkit

Low-poly 3D assets as code for three.js, Godot, Unity: IK walkers, rolling vehicles, hinged doors.

Hosted MCP server `https://gaitkit.com/mcp`, listed in the official MCP registry as `com.gaitkit/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 3D assets** (`developer.mcp_search_assets.search`): Search remixable low-poly 3D assets: creatures and mechs that walk with procedural IK, vehicles, buildings, nature and props. Returns coverage none|poor|ok; on none/poor say so honestly. Each result has tier free|pro (pro GLB downloads need a plan).
- **Who am I** (`developer.mcp_who_am_i.get`): Which Gaitkit account is calling (from the API key in the Authorization header), its plan, and the CDN token to put in shipped code. Anonymous callers get the free catalogue.
