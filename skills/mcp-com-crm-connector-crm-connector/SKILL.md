# CRM Connector

The integration hub for your CRM, field service and accounting apps: integrations and AI agents.

Hosted MCP server `https://platform-mcp.crm-connector.com`, listed in the official MCP registry as `com.crm-connector/crm-connector`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get AI agent options** (`tools.crm_connector_get_ai_agent_options.get`): AI Agents: Use when someone asks what AI Agents is, what an agent can do in one of their systems, or which AI agents their account has. With a system it says whether an agent exists there, its record types and a few automation ideas. Changes nothing. Not for setting one up (use plan_ai_agent) or for syncing two systems (use get_integration_options).
- **Get integration options** (`tools.crm_connector_get_integration_options.get`): Integrations: Use when someone asks what CRM Connector can do, whether it connects a system, or what travels between two systems. Without a system it says what the two products do; with two it details that pair, with a setup link. It needs no sign in. Not for setting one up (use plan_integration), single fields (use get_integration_fields) or a person's own integrations.
