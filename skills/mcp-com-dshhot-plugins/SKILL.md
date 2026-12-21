# dshhot — DeepSeek Harness Plugins & News

Search and browse DeepSeek Harness (DSH) plugins, install commands, compatibility and daily updates.

Hosted MCP server `https://dshhot.com/mcp`, listed in the official MCP registry as `com.dshhot/plugins`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_plugin_classes** (`media.plugins_list_plugin_classes.get`): List the classes search_plugins understands. Stored classes are listing: verified (已验证) and listed (仅收录), plus source-availability labels for npm packages (无公开仓库声明, 仓库不公开, 作者声称闭源, 仅收录 · 无公开源码). Official versus community, GitHub topics, star counts, and release tags are not classes. 列出检索能用的分类：收录状态和源码公开性。
