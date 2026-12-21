# Vaultan

Free in-browser PDF and photo tools on vaultan.app, its pages as Markdown, and app facts.

Hosted MCP server `https://vaultan.app/mcp`, listed in the official MCP registry as `app.vaultan/vaultan`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the browser tools on vaultan.app** (`tools.vaultan_list_browser_tools.get`): Lists every file tool on vaultan.app with what it does and its address: merge, split, compress, sign, redact, rotate and number PDFs, images to PDF, PDF to JPG, remove photo location, blur part of a photo, and a file converter. They run in the web browser on the person's own device: files are not uploaded and no account is needed. page_tool, where given, is the name of the WebMCP tool that the tool's own page registers in a browser that supports WebMCP: it runs the job on the file the person has chosen on that page and answers with counts and sizes only.
- **Facts about the Vaultan app** (`tools.vaultan_about_vaultan.get`): What the Vaultan app is, who publishes it, the platforms it is on, where to download it, its price, and where its security design and privacy policy are published.
- **Find pages on vaultan.app** (`tools.vaultan_find_pages.search`): Searches the titles and descriptions of the English pages of vaultan.app (features, browser tools, comparisons, guides, research, security) and returns the best matches with their addresses.
