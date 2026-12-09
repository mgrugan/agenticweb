# 360dialog

Manage WhatsApp Business accounts on 360Dialog: channels, templates, sandbox, inbox, and more.

Hosted MCP server `https://mcp.360dialog.com/mcp`, listed in the official MCP registry as `com.360dialog/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List skills** (`tools.mcp_list_skills.get`): List the 360Dialog skills available to you. A skill is a curated, up-to-date how-to guide for a 360Dialog process (e.g. drafting a compliant WhatsApp template, diagnosing a channel that stopped sending). Call this tool BEFORE answering any "how do I..." question about 360Dialog products or processes - it tells you which skills exist and when to use them. Once you find a match, call 'get_skill' with its 'name' to read the full guide.
- **Get 360Dialog signup link** (`tools.mcp_start_signup.get`): Returns the URL where a user can create a 360Dialog account. Only relevant if the user has not created a 360Dialog account yet.
- **Search client documentation** (`tools.mcp_search_client_documentation.search`): Search the 360Dialog client documentation at https://docs.360dialog.com/docs. Search across the documentation to find relevant information, code examples, API references, and guides. Use this tool when you need to answer questions about Client Documentation, find specific documentation, understand how features work, or locate implementation details. It is a keyword search: query with the words the documentation would use, such as a feature, setting, option, function or error message, rather than a full question. Each result links to its best-matching section; pass that link to `getPage` to rea
