# Chop it: meal planning, recipes, pantry and shopping

Weekly meal planning, recipes and pantry-aware shopping. Browse and draft without an account.

Hosted MCP server `https://chopit.app/mcp`, listed in the official MCP registry as `app.chopit/chopit`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up inputs** (`tools.chopit_discover.get`): Guest session. Private shopping run, review, progress, resume, undo or profile? Ask for sign-in without calling any tool. Optional lookup only for an unknown operation name, field or route. No input lists operations under execute and commit. A name returns its description, args schema and via. Refresh tools after sign-in.
