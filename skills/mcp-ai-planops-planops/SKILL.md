# PlanOps

PlanOps docs and free UK construction tools: RAMS review, handover schedule and plant register.

Hosted MCP server `https://mcp.planops.ai/mcp`, listed in the official MCP registry as `ai.planops/planops`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search PlanOps docs** (`developer.planops_search.search`): Semantic search over the public PlanOps documentation. Returns a ranked list of results, each with an id you can pass to `fetch` for the full text.
- **Search PlanOps docs (with snippets)** (`developer.planops_search_docs.search`): Semantic search over the public PlanOps documentation, returning titles, URLs and matching snippets.
- **PlanOps public API reference** (`developer.planops_get_api_reference.get`): The PlanOps public API. By default returns a compact list of endpoints (method, path, summary); pass full=true for the complete OpenAPI spec.
- **List PlanOps workflows** (`developer.planops_list_workflows.get`): List the outcome-oriented PlanOps workflows, optionally filtered by group (e.g. getting-started, design-change, compliance-assurance, quality-forms).
- **List PlanOps agent tasks** (`developer.planops_list_agent_tasks.get`): List the AI agent tasks PlanOps can run, with every category and its count. Without a category it gives each task's id, name and category; with one it adds a one-line summary and the trigger. Categories include (for example safety, quality, project-setup, compliance, documents, commercial, contracts, planning, progress-and-reporting, plant-and-equipment, temporary-works, environmental or forms-and-templates). Call get_agent_task for a task's inputs and outputs.
- **PlanOps connector catalogue** (`developer.planops_get_connector_catalogue.get`): List the third-party integrations PlanOps supports, optionally filtered by category.
