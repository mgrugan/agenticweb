# Yonatan Gross (yonyon.ai)

Ask about Yonatan Gross, browse his projects, and book an intro call. No sign-in.

Hosted MCP server `https://yonyon.ai/api/mcp`, listed in the official MCP registry as `ai.yonyon/yonyon`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse projects** (`media.yonyon_browse_projects.get`): Use this when a user asks what Yonatan has built or wants proof of production AI experience with a given stack. Returns his portfolio projects, each with a name, a one-line description and a link.
- **List intro call slots** (`media.yonyon_list_intro_slots.get`): Use this when the booking view needs every open intro-call time. It returns the open start times of the next two weeks grouped by local day, with the server clock and the booking page link. For the app only: a model uses book_intro_call.
