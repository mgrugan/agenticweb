# Coco Agent

Coco, the AI employee: find customers, catch sales and ad drops, watch competitors, answer email.

Hosted MCP server `https://cocoagent.co/v1/mcp`, listed in the official MCP registry as `co.cocoagent/coco`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find prospects with current evidence** (`search.coco_find_coco_leads.search`): Search TED procurement notices by public topic. Returns dated evidence, source links and coverage.
- **Explore Coco's capabilities** (`search.coco_get_coco_capabilities.get`): List what Coco can do: find customers, catch drops in sales and ads, watch competitors, answer customer email, check finances and servers, and run scheduled work. Filter by service, team or task. Shows supported services and ready-made playbooks. Starts no work and shows no account data.
