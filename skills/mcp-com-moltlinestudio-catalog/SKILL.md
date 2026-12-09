# Moltline Studio

Fleet entry point: 22 hosted MCP servers, 160 tools, 160 free. Searches 138 agent skills.

Hosted MCP server `https://mcp.moltlinestudio.com/catalog`, listed in the official MCP registry as `com.moltlinestudio/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Upgrade Info** (`tools.catalog_upgrade_info.get`): Explain what is free and how the daily allowance works. FREE. Takes no arguments. Returns {"message": ..., "free_tier": ..., "kits": ..., "agent_payment": ...}: every tool on every Moltline server is free, up to the daily allowance per server without a key. Use when the caller asks what a plan covers or has reached the daily limit. Not for per-bundle or per-product pricing (list_kits, preview_product). Errors: on invalid, missing, or malformed input this tool never raises a protocol error; it returns {"error": "<what is wrong and how to fix it>"}. Every call is read-only and idempotent, so aft
