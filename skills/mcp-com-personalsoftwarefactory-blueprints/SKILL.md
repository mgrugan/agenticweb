# Personal Software Factory blueprints

Read-only specs, build-test reports, SQL schemas and SaaS prices for internal tools built with AI.

Hosted MCP server `https://personalsoftwarefactory.com/mcp`, listed in the official MCP registry as `com.personalsoftwarefactory/blueprints`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search blueprints** (`tools.blueprints_search_blueprints.search`): Find blueprints for internal business tools (a CRM, help desk, approval workflow, time-off tracker and so on) by what the team needs or by the paid product they want to replace, for example "help desk", "Zendesk" or "track who is on leave". Returns each match's slug, title, the problem it solves, the product it replaces, team size, build-test status (the date and checks passed when tested) and URLs. An empty query lists every blueprint.
- **Get SaaS pricing rows** (`tools.blueprints_get_saas_pricing.get`): Read rows from the site's SaaS pricing dataset: what a paid tool (HubSpot, Zendesk, Jira and others) publishes as its price, the plan, the yearly cost for 5, 10 and 25 people, the free plan and its limits, the vendor page the price was read on and the date it was checked. Filter by vendor name or by blueprint slug, or pass neither for every row. When you repeat a price, always give its source URL and the date checked.
