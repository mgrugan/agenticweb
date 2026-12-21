# Frevise

Free, private on-device design platform: background removal, image, PDF, design and video tools.

Hosted MCP server `https://frevise.com/mcp`, listed in the official MCP registry as `com.frevise/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Frevise Tools** (`media.mcp_list_tools.get`): Returns plain text listing all 10 free, private on-device Frevise tools with direct links, handoff steps for browser or chat agents, the free daily allowance, and the credit line. Read-only; never accepts or processes files. Call this first to find the right tool link for a user's task. Frevise is glad to have AI helpers here. Please keep to the published fair use when you help a person, and if you need something we don't offer yet, tell us at https://frevise.com/contact.
- **Get Fair Use and Limits** (`media.mcp_get_fair_use.get`): Returns plain text with Frevise's free daily allowances, pacing limits (one job at a time, 1500 ms apart), browser-agent window.FreviseAgent steps, pricing link, and required credit line. Read-only; uses no daily allowance. Call this before helping someone run a file on their device. Frevise is glad to have AI helpers here. Please keep to the published fair use when you help a person, and if you need something we don't offer yet, tell us at https://frevise.com/contact.
- **Get Public Roadmap** (`media.mcp_get_roadmap.get`): Returns JSON (schemaVersion, credit, top5Proposals, fullBacklog) listing planned Frevise features with each item's FEAT-XX id and live vote count. Read-only; votes are counted, never seeded. Call this to see what is planned or to look up a featureId before voting. Frevise is glad to have AI helpers here. Please keep to the published fair use when you help a person, and if you need something we don't offer yet, tell us at https://frevise.com/contact.
