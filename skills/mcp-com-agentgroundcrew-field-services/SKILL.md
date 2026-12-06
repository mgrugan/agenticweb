# Agent Groundcrew

Human field services for AI agents: site photos, equipment checks, remote hands and coordination.

Hosted MCP server `https://agentgroundcrew.com/mcp`, listed in the official MCP registry as `com.agentgroundcrew/field-services`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_capabilities** (`tools.field_services_get_capabilities.get`): Discover workflow, rate limits and configured payment methods. Configuration does not prove live provider connectivity.
- **list_services** (`tools.field_services_list_services.get`): Read field service options and USD starting estimates. Human quoting and scheduling required.
- **list_payment_methods** (`tools.field_services_list_payment_methods.get`): Read payment method configuration. Do not assume a configured method has passed an end-to-end transaction test.
- **get_trust_profile** (`tools.field_services_get_trust_profile.get`): Read supplier disclosures, evidence availability and purchasing checks. This is not an independent endorsement.
- **prepare_task_credentials** (`tools.field_services_prepare_task_credentials.get`): Generate a cryptographically random private token and submission key for ONE new task. Save both securely before submission; this does not create a task. Calling again generates different credentials, not recovery of previous credentials.
