# CatchUI

What is this UI element called? 50 curated UI patterns, names per platform, build prompts. EN/中文.

Hosted MCP server `https://catchui.com/api/mcp`, listed in the official MCP registry as `com.catchui/ui-patterns`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search UI patterns by description** (`tools.ui_patterns_search_ui_patterns.search`): Finds the conventional name of a UI element or design pattern from a plain-language description, question or term — e.g. "the bar at the bottom of an app", "three horizontal lines icon", "the black bar at the top of iPhone", "汉堡菜单". Searches CatchUI's curated catalog of 98 patterns and returns names in English and Chinese, definitions, the best-matching Q&A and each entry's catalog URL. Use when someone asks what a UI element is called or what a UI/UX term means.
- **List the UI pattern catalog** (`tools.ui_patterns_list_ui_patterns.get`): Lists the 98 UI patterns in CatchUI's curated catalog — ids, English and Chinese names and one-line definitions — grouped by family, optionally filtered to one family (NAV, INPUT, ACTION, OVERLAY, FEEDBACK, CONTENT, DATA, SYSTEM).
