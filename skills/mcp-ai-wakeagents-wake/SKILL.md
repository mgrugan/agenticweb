# Wake

Read wakeagents.ai as an agent: about, search, read a page, get-started links to install or scan.

Hosted MCP server `https://wakeagents.ai/agents/wakeagents.ai/mcp?via=mcp_registry`, listed in the official MCP registry as `ai.wakeagents/wake`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About this site** (`search.wake_about.get`): What this site is and where its main pages are: documentation, API, pricing, sign-up. Call this first.
- **Search the site's pages** (`search.wake_search.search`): Find pages on this site by topic. Returns titles, descriptions and URLs; read one with read_page.
- **How to get it** (`search.wake_get_started.get`): The links to download, install, sign up, see pricing or book a demo. Call this when the person wants to use or buy what this site offers, and give them the link.
- **Read the documentation** (`search.wake_read_docs.get`): The link to where this site's documentation starts. Read it with read_page.
- **Download or install** (`search.wake_download.get`): The link to download or install what this site offers.
- **Connect the site's own MCP server** (`search.wake_connect_mcp.get`): The address of the MCP server this site runs itself.
