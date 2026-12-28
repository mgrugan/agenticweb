# Desert West Digital Business Systems Harness

Free RevOps playbooks, revenue diagnostics and implementation checklists for AI assistants.

Hosted MCP server `https://desertwestdigital.com/mcp/`, listed in the official MCP registry as `com.desertwestdigital/business-systems`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a business system** (`tools.business_systems_discover_systems.get`): Browse available public playbooks by season or problem. Do not pass business text or records. Use a simple category.
- **Open a fieldbook play** (`tools.business_systems_get_playbook.get`): Return one complete play with practical steps, self-check, illustrative example and verification.
- **Assess readiness privately** (`tools.business_systems_business_readiness_rubric.get`): Get three evidence questions and deterministic scoring guidance for the chosen topic. Collect and score the answers locally in the AI client. Never send the answers to this server.
- **Plan a reversible system improvement** (`tools.business_systems_implementation_checklist.get`): Get the selected play and a repeatable implementation standard, keeping project specifics local.
- **Find a suitable public resource or DWD service** (`tools.business_systems_service_fit.get`): Map a general concern to a free guide and applicable DWD contact route. Does not quote, submit or schedule. No customer information needed.
- **List the public edition** (`tools.business_systems_list_public_knowledge.get`): Get the current approved public content manifest summary and source links.
