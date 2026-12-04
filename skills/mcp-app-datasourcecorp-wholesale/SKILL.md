# Datasource Wholesale Background Check API

Datasource wholesale background check API docs. Sandbox tools: sandbox.datasourcecorp.app/mcp

Hosted MCP server `https://api.datasourcecorp.app/mcp`, listed in the official MCP registry as `app.datasourcecorp/wholesale`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List API operations** (`developer.wholesale_list_operations.get`): Lists every operation of the API (operationId, HTTP method, path, summary), grouped by tag. Then call get_operation for one operation's full details.
- **Search the docs** (`developer.wholesale_search_docs.search`): Searches the integration guide, error catalog, changelog, operations and webhooks. Returns the best-matching sections with a snippet and a link; read one in full with get_guide_section, get_error, get_operation or get_webhook.
- **List webhook events** (`developer.wholesale_list_webhooks.get`): Lists every webhook event we send (event name and summary). Then call get_webhook for its fields and an example payload.
