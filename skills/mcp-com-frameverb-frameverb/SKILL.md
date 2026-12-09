# Frameverb

Read-only discovery of Frameverb creative tasks and provider routes.

Hosted MCP server `https://frameverb.com/mcp-public`, listed in the official MCP registry as `com.frameverb/frameverb`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_capabilities** (`tools.frameverb_list_capabilities.get`): List versioned task, input, control and execution contracts. Wired routes are not proof of enabled submission or usable credentials. No provider calls or spending.
- **list_routes** (`tools.frameverb_list_routes.get`): List video routes and their current release gates. This does not generate media.
