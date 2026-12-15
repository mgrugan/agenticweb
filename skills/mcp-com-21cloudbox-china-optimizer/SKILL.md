# 21YunBox China Optimizer

Make a website work in mainland China: setup steps, 21YunBox China Optimizer requests, status.

Hosted MCP server `https://mcp.21cloudbox.com/mcp`, listed in the official MCP registry as `com.21cloudbox/china-optimizer`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How to set up 21YunBox China Optimizer** (`tools.china_optimizer_get_china_setup_steps.get`): Call this first when someone wants their website to work, load or be allowed in mainland China (for example: "make my site work in China", "my site is slow or blocked in China", "do I need an ICP license"). Returns the steps for their platform: connect the platform, send the request, and what to tell the person.
