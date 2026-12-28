# Arbokui

Look up Arbokui React parts for Tailwind v4: use rules, props and install steps.

Hosted MCP server `https://arbokui.com/mcp`, listed in the official MCP registry as `com.arbokui/arbokui`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find parts** (`tools.arbokui_list_components.get`): Find Arbokui parts: components, blocks, website components, illustrations, and templates. A query returns up to 30 close matches, best first, with a one-line description. No query lists every name.
- **Get theme rules** (`tools.arbokui_get_theme_rules.get`): Get the Arbokui theme contract: tones, emphasis levels, sizes, color tokens, density and motion variables, and the contrast pairs every theme must pass. Names this connection's theme, if any.
- **Get the design file** (`tools.arbokui_get_design_md.get`): Get the DESIGN.md for this connection's theme: its color, type, spacing, corner, and motion tokens, and the rules every component follows. Save it as DESIGN.md in the project root.
