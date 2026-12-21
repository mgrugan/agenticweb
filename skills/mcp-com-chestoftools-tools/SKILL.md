# ChestOfTools

160+ free calculators and converters: units, math, finance, net pay, dates, text, PDF and images.

Hosted MCP server `https://chestoftools.com/mcp`, listed in the official MCP registry as `com.chestoftools/tools`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find tools** (`finance.tools_find_tools.search`): Finds the ChestOfTools tools for a task and returns each one with its name, area, description and input schema, best match first. Call it first, with the task in a few words ("miles to km", "net salary Germany", "merge PDF"), or with a tool name. Then call run_tool with the name and the arguments. With no match, it returns no tools: try other words, or list_tools.
- **List tools** (`finance.tools_list_tools.get`): Lists the tools of one area by name, title and description. With no area, it lists the areas with their tool names. Use it to browse when find_tools gives no good match, then call run_tool; find_tools with the tool name gives its input schema.
