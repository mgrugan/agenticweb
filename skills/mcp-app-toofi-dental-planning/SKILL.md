# Toofi Dental Planning MCP

Agent-native dental planning MCP for plan drafts, presentations, and price estimates.

Hosted MCP server `https://toofi.app/mcp`, listed in the official MCP registry as `app.toofi/dental-planning`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Discover Toofi capabilities** (`shopping.dental_planning_discover_capabilities.get`): Discover Toofi agent-native dental planning capabilities, links, safety boundary, and billing rails.
- **Look up dental procedures** (`shopping.dental_planning_lookup_dental_procedures.search`): Map a natural-language dental procedure query to structured Toofi procedure catalog entries and pricing anchors. No PHI.
- **Preview plan draft schema** (`shopping.dental_planning_preview_plan_draft_schema.get`): Preview the structured Toofi treatment-plan draft response schema for agent-native clinical workflows.
- **List demo patients** (`shopping.dental_planning_list_demo_patients.get`): List public no-PHI Toofi demo patients so agents can inspect patient response structure.
- **Get demo patient** (`shopping.dental_planning_get_demo_patient.get`): Get one public no-PHI Toofi demo patient.
- **List demo plans** (`shopping.dental_planning_list_demo_plans.get`): List public no-PHI Toofi demo treatment plans.
