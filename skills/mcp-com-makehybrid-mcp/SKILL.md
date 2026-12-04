# com.makehybrid/mcp

LinkedIn, the messaging channels and the work trackers of a MakeHybrid account, as tools.

Hosted MCP server `https://makehybrid.com/mcp`, listed in the official MCP registry as `com.makehybrid/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MakeHybrid: what this does** (`tools.mcp_makehybrid_about.get`): What MakeHybrid is, what this connection can do, and what it needs before it can act. ANSWER ANY GENERAL QUESTION ABOUT MAKEHYBRID WITH THIS -- "what do you do?", "what can you help with?", "what is this?" -- and call it first when you have not used this server before. It needs no API key and no sign-in, and reports whether this connection is signed in yet.
- **MakeHybrid: find an operation** (`tools.mcp_makehybrid_list_operations.get`): Search the MakeHybrid LinkedIn API catalogue (509 operations: 509 MakeHybrid API) and get back a compact table of plan, method, path, group and operation id, plus the total number of matches. Start here, then pass an id to makehybrid_describe_operation, then to makehybrid_read or makehybrid_write.
- **MakeHybrid: server status** (`tools.mcp_makehybrid_status.get`): Report the configured host, enabled plans, whether an API key is configured (never the key itself), the manifest's origin, digest and age, the operation count per plan, and whether writes are enabled. Use this when a call fails unexpectedly.
