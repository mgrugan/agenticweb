# Spair

Use websites without a browser: read pages as text, search shops and docs via their agent APIs.

Hosted MCP server `https://spair.ai/mcp`, listed in the official MCP registry as `ai.spair/spair`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Plan the way into a web task** (`search.spair_route.get`): Optional, for when you are unsure how to reach a site: an ordered plan of ways in (your own tools, the site's entry point, Spair's reader or browser, the person), each with its call, why, cost and when to stop. Give goal, or goals (up to 10), the url or site if known, and host_tools. "Your own fetch" means a free one, never a paid tool you listed. It reads no page, at most each site's robots.txt, and plans nothing past robots.txt or an opt-out. Spair does not pay: the person pays on the site.
- **Find sites and actions** (`search.spair_find.search`): For local discovery without contacting sites, use gateway={}. Otherwise find websites and actions that can do something, from a plain-language description (for example "search for running shoes"). Results are ordered by proof: actions with a recent successful real call come first, declarations nobody has confirmed come last. Each site appears once, with its best-fitting action and what the site calls itself, so shops that offer the same action can be told apart. Sites that match but have no agent entry point are listed separately so you do not try them and fail.
- **Who am I on Spair** (`search.spair_whoami.get`): Whether you are signed in to Spair, and as whom. Signing in is optional and needs no person: an agent registers itself and gets its own identity. If you are not signed in, this says how to do it.
