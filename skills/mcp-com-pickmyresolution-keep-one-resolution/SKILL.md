# Keep One Resolution

Helps you pick one New Year's resolution you will actually keep, matched to your life now.

Hosted MCP server `https://mcp.pickmyresolution.com/mcp`, listed in the official MCP registry as `com.pickmyresolution/keep-one-resolution`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get resolution details** (`tools.keep_one_resolution_get_resolution.get`): Returns the full detail for one action in the bank of 30: its life area and feeling, the first move for week one, the resolution at all three time levels (30 minutes, 2 hours, and 5 hours a week), the guard line for each kind of past failure, and up to 3 similar actions. Accepts an action id or name from pick_resolution or search_resolutions, or an area plus a feeling. When nothing matches, the result says so and gives example ids.
