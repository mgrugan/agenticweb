# EasyFlow

AI agent for HR, L&D and trainers: search EasyFlow flows, features, stories and pricing.

Hosted MCP server `https://easyflowapi.easydo.ai/mcp`, listed in the official MCP registry as `ai.easydo.flow/easyflow`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About EasyFlow** (`search.easyflow_about_easyflow.get`): Overview of EasyFlow: what it is, who it is for, the three products (RecruitFlow, CourseFlow, LiveFlow) and an index of every page on the site. Call this first.
- **Search the EasyFlow site** (`search.easyflow_search_site.search`): Full-text search over the EasyFlow website: products, features, proctoring, AI interviews, use cases, customer stories, partner programme, changelog and policies. Returns the best-matching sections with their page URLs.
- **Search ready-made flows** (`search.easyflow_search_flows.search`): Search EasyFlow's template gallery: ready-to-run recruitment, onboarding, compliance, training and assessment flows an organisation can copy and launch. Leave the query empty to list them all.
- **EasyFlow pricing** (`search.easyflow_get_pricing.get`): Current EasyFlow plans (monthly and yearly prices in USD), what each includes (live participants, flows, team members, AI credits, storage), credit rates and enterprise add-ons.
