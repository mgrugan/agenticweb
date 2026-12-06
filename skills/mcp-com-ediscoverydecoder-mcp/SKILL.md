# eDiscovery Decoder

Free TAR validation calculators (elusion, recall, sample size) and daily eDiscovery news.

Hosted MCP server `https://mcp.ediscoverydecoder.com/mcp`, listed in the official MCP registry as `com.ediscoverydecoder/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ping** (`media.mcp_ping.get`): Health check: confirm the eDiscovery Decoder News/Calc MCP server is reachable before a demo or when troubleshooting a connection. Returns server name and version. No inputs.
- **List eDiscovery Decoder MCP Capabilities** (`media.mcp_list_capabilities.get`): List the full eDiscovery Decoder MCP surface — every tool, prompt, and resource, plus the suggested demo flow and safety boundaries — with an example prompt for each tool. Use when it is unclear which tool fits the question, or when tool search shows only part of the list.
- **Get eDiscovery Decoder MCP Demo Guide** (`media.mcp_get_demo_guide.get`): Return a short, human-readable walkthrough for testing this server: the endpoint, the tool/prompt/resource names, and ready-to-paste sample prompts. Use to give someone a guided demo. list_capabilities returns the full machine-readable capability catalog.
- **Get MCP Prompt Template** (`media.mcp_get_prompt_template.get`): Return the rendered text of one of this server's guided prompts (mcp-demo-tour, tar-matter-kickoff, weekly-digest). Use when the client can call tools but cannot open MCP prompts directly, or when you want to inspect a prompt's wording before using it.
- **Search eDiscovery News** (`media.mcp_search_news.search`): Find recent eDiscovery / legal-AI / TAR news by topic, tag, or date range. Use when the user asks what's new or recent in eDiscovery, wants stories on a subject, or asks about a time window. get_news_brief returns a ready-made top-stories roundup.
- **Get eDiscovery News Brief** (`media.mcp_get_news_brief.get`): Get the current eDiscovery Decoder news brief: top stories plus a Week in Review breakdown, returned both as structured data and as display-ready Markdown (formatted_brief) with a 'why it matters' line per story. Use when the user wants a roundup or summary of current eDiscovery AI news rather than a keyword search.
