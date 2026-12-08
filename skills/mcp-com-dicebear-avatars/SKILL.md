# DiceBear

Avatars from a seed: browse the DiceBear styles and their options, get avatar URLs and SVGs.

Hosted MCP server `https://api.dicebear.com/mcp`, listed in the official MCP registry as `com.dicebear/avatars`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List avatar styles** (`tools.avatars_list_styles.get`): Lists the DiceBear avatar styles with creator, license, whether credit is required, whether the style is animated and a preview link. Start here to pick a style, then call get_style_options for what it can change. With credits, it adds the credit line and license link of each style.
