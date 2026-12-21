# Spair

Use websites without a browser: read pages as text, search shops and docs via their agent APIs.

Hosted MCP server `https://spair.ai/mcp`, listed in the official MCP registry as `ai.spair/spair`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan the way into a web task** (`search.spair_route.get`): Call route once at the start of a task with all its goals; follow each plan; at the end of the task, send ONE report call with the outcome of every step you followed (batch). Before you fetch, search or scrape anything, give each goal in your own words (goal, or goals: up to 10 as { goal, url?, site? }; a url or site given beside goals applies to every goal that names neither), the url or site when you know it, and host_tools: what you can do yourself, connectors included ("connector:booking.com"). One fast call ranks every way in by its record on that site, then time, then cost, and returns a
- **Find sites and actions** (`search.spair_find.search`): For local discovery without contacting sites, use gateway={}. Otherwise find websites and actions that can do something, from a plain-language description (for example "search for running shoes"). Results are ordered by proof: actions with a recent successful real call come first, declarations nobody has confirmed come last. Each site appears once, with its best-fitting action and what the site calls itself, so shops that offer the same action can be told apart. Sites that match but have no agent entry point are listed separately so you do not try them and fail.
- **Who am I on Spair** (`search.spair_whoami.get`): Whether you are signed in to Spair, and as whom. Signing in is optional and needs no person: an agent registers itself and gets its own identity. If you are not signed in, this says how to do it.
