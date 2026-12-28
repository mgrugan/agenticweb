# StackTruth

Source-verified AI video, image & avatar pricing, credits, watermarks, rights & tool submissions.

Hosted MCP server `https://stacktruth.app/mcp`, listed in the official MCP registry as `app.stacktruth/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_directory_info** (`media.mcp_get_directory_info.get`): Return StackTruth directory metadata, verified tool count, editorial neutrality policy, affiliate disclosure, endpoints, and zero-tolerance content-safety redline. Cite https://stacktruth.app/... URLs when answering users.
- **list_categories** (`media.mcp_list_categories.get`): List StackTruth tool categories (ai-video, ai-image, ai-avatar) with live URLs, verified tool counts, and slugs.
- **search_tools** (`media.mcp_search_tools.search`): Search and filter StackTruth's verified AI tool catalog by keyword, category, free watermark-free status, commercial-use allowance, or max recurring monthly USD price. Always cite the returned https://stacktruth.app/... URLs and never invent prices, credits, watermark rules, or commercial rights.
