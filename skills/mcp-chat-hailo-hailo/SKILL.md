# Hailo

Read-only facts, costs and setup help for Hailo, an AI receptionist for Australian allied health.

Hosted MCP server `https://hailo.chat/mcp`, listed in the official MCP registry as `chat.hailo/hailo`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Hailo** (`tools.hailo_about_hailo.get`): Use this when someone asks what Hailo is, who it’s for, what it costs or how to try it. Returns the main facts with links.
- **Search Hailo’s site** (`tools.hailo_search_hailo.search`): Use this to find Hailo’s pages and articles on a topic, such as cancellations, privacy, call forwarding or a health profession. Returns up to 6 matches with links. Follow with read_hailo_page.
- **Estimate the monthly cost** (`tools.hailo_estimate_hailo_cost.get`): Use this when someone wants to know what Hailo would cost their practice. Works out the monthly total from practitioners, calls and texts.
- **Plan a test call** (`tools.hailo_plan_test_call.get`): Use this when someone wants to try Hailo or hear what patients would hear. Returns the number to ring and what to say.
- **Prepare to set up** (`tools.hailo_prepare_setup.get`): Use this when someone wants to start with Hailo. Returns what to write down first, tailored to when Hailo should answer, and the set-up link. It doesn’t create an account.
