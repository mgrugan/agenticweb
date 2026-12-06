# CookieInspector

Check what a site's cookie banner really blocks: CMP, trackers, cookies before consent.

Hosted MCP server `https://api.cookieinspector.com/mcp`, listed in the official MCP registry as `com.cookieinspector/cookieinspector`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What CookieInspector can do here** (`tools.cookieinspector_get_capabilities.get`): Describe what CookieInspector checks on a website (cookies and trackers before and after the consent click, banner behaviour, consent platform, Google Consent Mode), which tools work without an account, which need a CookieInspector API key, and the quotas. Call this first when unsure which tool to use. Technical findings, not legal advice.
