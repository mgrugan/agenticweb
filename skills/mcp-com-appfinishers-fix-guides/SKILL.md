# App Finishers fix guides

Paste an error from a Supabase, Lovable or Bolt app and get the matching step-by-step fix guide.

Hosted MCP server `https://appfinishers.com/mcp`, listed in the official MCP registry as `com.appfinishers/fix-guides`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List fix guides** (`tools.fix_guides_list_guides.get`): List the fix guides by group, with their slugs. Optional filter: words that must all appear in the title (e.g. "lovable deploy", "storage", "500").
