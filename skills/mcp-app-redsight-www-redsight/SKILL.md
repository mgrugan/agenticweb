# RedSight

Security scanner for vibe-coded and AI-built apps: scan a live site, get findings with fixes.

Hosted MCP server `https://www.redsight.app/mcp`, listed in the official MCP registry as `app.redsight.www/redsight`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a RedSight security guide** (`tools.redsight_find_security_guide.search`): Find RedSight's practical security guides for vibe-coded and AI-built apps, for example checking Supabase RLS from the outside, which API keys may live in browser code, Firebase rules that look right but are not, and vetting packages an AI added. Returns titles, summaries and links.
