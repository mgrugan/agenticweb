# DarkKnight Cave Motion Library

Search attributed motion recipes and prepare prompts for your coding agent. No API key required.

Hosted MCP server `https://cave-motion.darkknightcave.workers.dev/mcp`, listed in the official MCP registry as `co.darkknightcave/motion`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_motion** (`search.motion_search_motion.search`): Find motion recipes by effect, use case, category, or stack. Returns compact matches; select an ID and call prepare_motion. No generation or network fetches.
