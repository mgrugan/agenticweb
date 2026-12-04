# PixilUI components

Search and install PixilUI React components for AI product UI into your app.

Hosted MCP server `https://mcp.pixilui.com/mcp`, listed in the official MCP registry as `com.pixilui/pixilui`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search components** (`shopping.pixilui_search_items.search`): Find PixilUI items for a UI job. Describe what the interface has to do in plain words ("ask before the agent sends", "show tool calls with their output", "modal to confirm a delete"). Searches titles, descriptions, when-to-use notes and tags and returns the best matches first. Call this before writing any UI by hand.
- **List components** (`shopping.pixilui_list_items.get`): Browse every PixilUI item, optionally filtered by category or tier. Returns slug, title, kind, category, tier and a one-line description.
- **Find animated icons** (`shopping.pixilui_find_icons.search`): Find PixilUI animated icons (132, free, based on Hugeicons) for a job: "copy", "send", "approval", "tokens". Returns each icon's component, import, install command, what it means and the hooks that move it (hover, data-state values, aria-expanded or aria-pressed, data-working), plus the bundles. Filter by bundle or group, by a data-state, or by whether it loops while working.
- **Agent skill** (`shopping.pixilui_get_skill.get`): The PixilUI skill for coding agents: SKILL.md and its rule files (design, motion, copy, accessibility, composition, responsive, checklist, components by job, a worked example). Call without a file for SKILL.md and the file list, or with a file name for one file.
