# Equipe Inteligente

Read-only public content of Equipe Inteligente: overview, blog, areas served and contact.

Hosted MCP server `https://equipeinteligente.com/mcp`, listed in the official MCP registry as `com.equipeinteligente/site`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Product overview** (`tools.site_get_overview.get`): What Equipe Inteligente is, who it is for and where to read more (the site's llms.txt). No parameters.
- **Search blog posts** (`tools.site_search_posts.search`): Search the published blog posts of this site by words of the title, description or keywords. Returns title, URL, description and date.
- **List areas served** (`tools.site_list_areas.get`): Professions and areas the site has a page for: name, URL and a one-line summary of each. No parameters.
- **Official commercial contact** (`tools.site_get_contact.get`): Official commercial channels: the WhatsApp link with a ready message (a person answers) and the page where an existing client finds their panel. Read-only: it never creates a lead and never sends anything. No parameters.
