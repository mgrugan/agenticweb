# GitShine

GitHub stats, Wrapped, comparisons and README cards for any user, repository or organization.

Hosted MCP server `https://gitshine.com/mcp`, listed in the official MCP registry as `com.gitshine/gitshine`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **README widget** (`developer.gitshine_get_readme_widget.get`): The Markdown line for an animated GitShine widget in a GitHub profile README: typing (lines that type themselves; style terminal, hero or plain), banner (title over glowing contribution squares; with username, the user's real year), skills (brand icon tiles from names like ts, react, k8s, postgres), views (a profile view counter; badge for the small style), wakatime (last 7 days from a public WakaTime profile), posts (latest posts from dev.to, Medium, Hashnode, Substack or an RSS feed) or quote (a programming quote a day). For the snake or the 3D graph, use get_readme_card with layout snake or
