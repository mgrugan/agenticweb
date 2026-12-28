# 1234asdf demo (no sign-in)

Try 1234asdf with no account: search and read sample saved articles with source quotes. Read-only.

Hosted MCP server `https://mcp.1234asdf.com/demo/mcp`, listed in the official MCP registry as `com.1234asdf/demo`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the 1234asdf demo** (`search.demo_search.search`): 1234asdf public demo: searches 10 sample public articles (not your data) by keyword; 1-3 short keywords (names, numbers, terms) match better than sentences. Returns up to 5 items (max 10), each with id and snippet; if none, recently_saved titles (not matches).
- **List demo spaces** (`search.demo_list_spaces.get`): 1234asdf public demo: returns the spaces of the 10 sample articles, each with its id, name and purpose preview.
