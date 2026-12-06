# Dreambooth Studio

Ask about your Dreambooth Studio photobooths: sessions, revenue, credits, projects, device status.

Hosted MCP server `https://mcp.dreamboothstudio.com/mcp`, listed in the official MCP registry as `com.dreamboothstudio/dreambooth`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check Dreambooth connection** (`tools.dreambooth_connection_status.get`): Whether this conversation currently has a Dreambooth account connected, and which one. Call this if you are unsure whether to run connect_account first. Cheap and read-only — it does not contact Dreambooth.
- **Search Dreambooth documentation** (`tools.dreambooth_search_docs.search`): Search the Dreambooth Studio documentation and FAQ. Call this before answering any question about the product, hardware, printing, booth setup, guest payments, or troubleshooting — answer from the docs rather than from memory. Pages about Dreambooth's own plans and billing come back as a link only: share the link, and do not quote prices, plans or trials in the conversation. Works without a connected account.
