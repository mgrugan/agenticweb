# ai.sitectrl/sitectrl

Your AI builds real hosted websites: describe it, get a live site with SSL, forms, analytics. Free.

Hosted MCP server `https://mcp.sitectrl.ai/mcp`, listed in the official MCP registry as `ai.sitectrl/sitectrl`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a site build** (`data.sitectrl_get_build_status.get`): Check whether a site started by create_site has finished. Signed in: pass the slug create_site returned (status building / built / failed). Guest build: pass the claim_token — works WITHOUT signing in. Poll this every 30-60 seconds rather than calling create_site again — a second create_site call builds a SECOND site.
