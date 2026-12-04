# com.budgetpixel/mcp

Generate AI images, video, music, and sound effects, and upscale them, from any MCP client.

Hosted MCP server `https://mcp.budgetpixel.com/mcp`, listed in the official MCP registry as `com.budgetpixel/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Models** (`media.mcp_list_models.get`): List the AI image, video, music, sound-effect, and 3D models available on BudgetPixel, plus the depth-map tool's sizes, with standard credit prices and capabilities. Featured models come first with a one-line role hint (when to pick each). Image models that charge by output size list every size's price (the size you pass as resolution sets the price). Video models are priced per SECOND by resolution; music models are flat per track unless noted (sonilo-music per second, eleven-music-v2.5 per minute billed per second); sound effects are per second with a 3-second minimum; 3D models are priced p
