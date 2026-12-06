# Canopy documentation

Answers questions about the Canopy dashboards and API from the published docs. No sign-in.

Hosted MCP server `https://canopy-io.com/mcp`, listed in the official MCP registry as `com.canopy-io/docs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List every page of the Developer Console and Admin Workspace** (`developer.docs_list_surfaces.get`): Every left-nav page of both signed-in applications: the application, the menu path in the labels on screen, the capability that opens it, what must be selected first, and the guide that walks through it. The same data as /ai/ui-map.json.
- **Find where something is done in the dashboards** (`developer.docs_find_surface.search`): Given what someone wants to do ("rotate a webhook secret", "invite an administrator", "why can't I see Hierarchy"), return the pages where it happens, ranked, each with its menu path, the capability that opens it, and its guide.
- **Find the API operation behind a task** (`developer.docs_search_api.search`): Search the published OpenAPI documents by words from the task or the resource. Returns method, path, operation id, and the reference page for each match. Reference pages live at /docs/api-reference/{operationId}; never guess those URLs.
