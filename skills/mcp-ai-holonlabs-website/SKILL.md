# website

Holon Labs' website: Holon, the agentic app platform, and Odyssey, its agent readiness testing.

Hosted MCP server `https://holonlabs.ai/mcp/website`, listed in the official MCP registry as `ai.holonlabs/website`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **open_holon_labs** (`tools.website_open_holon_labs.get`): Open a Holon Labs page in the interactive view. Choose a page from list_pages; the response includes its copy and navigation for hosts without a UI.
- **list_pages** (`tools.website_list_pages.get`): List Holon Labs pages with their names, labels, titles, layouts, and URLs. Pass a page name to get_page or open_holon_labs to read its full copy.
- **get_page** (`tools.website_get_page.get`): Read a Holon Labs page by name, including its full copy and navigation, without opening a view.
