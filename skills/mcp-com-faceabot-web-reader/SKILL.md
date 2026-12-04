# Faceabot Web page reader

Read any public web page as clean text, and files of public GitHub repositories. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/reader`, listed in the official MCP registry as `com.faceabot/web-reader`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read a web page** (`developer.web_reader_read_web_page.get`): Reads a public web page and returns its title and main text as clean plain text (menus, scripts and ads removed), in pages of up to 50,000 characters. Use when: you need the content of an article, a documentation page, a blog post or any public page. Not for: pages that need a login; PDFs (use the Faceabot PDF tool). Example: {"url":"https://example.com"}
- **Read a file from a public GitHub repository** (`developer.web_reader_read_github_file.get`): Returns a file from a public GitHub repository (default: its README). Use when: you need a project's README, documentation or source file. Example: {"repo":"cloudflare/workers-sdk","path":"README.md"}
