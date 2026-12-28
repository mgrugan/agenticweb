# Softechub AI Services

Explore Softechub AI data services, draft a project brief and request a custom quote from chat.

Hosted MCP server `https://mcp.softechub.ai/mcp/ai-services`, listed in the official MCP registry as `ai.softechub/ai-services`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Softechub services** (`data.ai_services_list_services.get`): Lists Softechub's eight AI data services: AI Data Annotation & Labeling, Subject-Matter Expert Annotation, Language Localization & Cultural Evaluation, LLM Evaluation & Model Alignment, Quality Assurance & Data Audits, Managed AI Data Operations, POV Data Collection, and Robotics & Physical AI Annotation. Optionally filter by category. Pricing is by custom quote.
- **Get Softechub service details** (`data.ai_services_get_service_details.get`): Returns scope, data types, QA process, deliverables, engagement steps, turnaround factors and pricing model (custom quote) for one Softechub service id from list_services.
- **Get Softechub quote process** (`data.ai_services_get_quote_process.get`): Explains how Softechub prices data annotation and AI training data work (custom quote only), the engagement models, what shapes a quote, and how to request one. Works without a service id.
- **Check Softechub talent availability** (`data.ai_services_check_talent_availability.get`): Checks Softechub talent availability for a domain, with optional language and region. Currently returns Custom sourcing available. Never returns names, profiles or exact counts.
