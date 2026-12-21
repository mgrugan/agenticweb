# Identify

Public AI coaching pricing and workflows; OAuth-protected Identify OS workspace reads.

Hosted MCP server `https://identify.com.au/_api/mcp`, listed in the official MCP registry as `au.com.identify/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Identify services and next steps** (`tools.mcp_identify_get_services.get`): Start here to understand who Identify helps, what personal AI coaching includes, and the verified URLs for pricing, booking, documentation and the safe sandbox.
- **Get service scope and private fee policy** (`tools.mcp_identify_get_pricing.get`): Returns the free introductory session, founder-led 90-day coaching scope, optional services and the policy that paid fees are agreed privately. A null price means not publicly quoted, not free. Does not buy or book anything.
- **List department playbooks** (`tools.mcp_identify_list_functions.get`): Find the seven business departments supported by Identify before choosing a workflow. Returns department names, buyers, public playbook URLs and headlines.
- **List public workflow patterns** (`tools.mcp_identify_list_workflows.get`): Browse the 84 public example workflow patterns. Optionally choose one department; returns titles, steps and source URLs for ideas, not claims of measured client results.
- **Find workflows for a task** (`tools.mcp_identify_find_workflows.search`): Search the public workflow library using a non-confidential task or pain point. Optionally filter by department. Returns up to twelve ranked relevant example workflows and their source links.
- **List industry playbooks** (`tools.mcp_identify_list_industries.get`): Use when a business wants industry-specific examples. Returns all seven supported industry names, slugs and public page URLs.
