# Holston AI

AI visibility audits, llms.txt and schema generators, instant quotes, missed-call and ROI tools.

Hosted MCP server `https://holstonai.com/mcp`, listed in the official MCP registry as `com.holstonai/holston-ai`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MVP Timeline ROI Calculator** (`tools.holston_ai_calculate_mvp_timeline_roi.get`): Compares a Holston AI fixed-price 2–4 week build against a traditional ~6-month build. Returns build costs, labor savings captured, cost of delay, developer-weeks freed, payback week, and a month-by-month cumulative net position over the analysis window.
- **Boilerplate Schema Generator** (`tools.holston_ai_generate_boilerplate_schema.get`): Generates a production-ready Next.js App Router repository layout, Prisma schema, and PostgreSQL DDL for a business domain (b2b_saas, marketplace, healthcare_admin, logistics, restaurant_retail, professional_services, manufacturing). Multi-tenant by default with org membership and audit logging; optional agent-run tables.
- **AI Agent Templates** (`tools.holston_ai_get_agent_templates.get`): Lists Holston AI's ready-built AI receptionist templates by industry (HVAC, plumbing, roofing, dental, law and more): the services, the questions the agent asks, the default call flow, optional steps, and emergency handling. Give an industry id for one template, or omit it for the list. Use it before design_ai_agent.
