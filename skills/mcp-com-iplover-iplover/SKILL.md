# iplover

IP owner, network type, blocklists, domain health, DNS and crawler checks from public sources.

Hosted MCP server `https://iplover.com/mcp`, listed in the official MCP registry as `com.iplover/iplover`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show the caller's IP address** (`tools.iplover_check_my_ip.get`): The public IP address this MCP request came from, with Cloudflare's approximate location and network for it. For a remote agent this is usually the agent platform's address, not the end user's device. The full report is at report_url (/ip/<address> on iplover.com).
