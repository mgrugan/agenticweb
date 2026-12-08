# ARC: open benchmark of whether AI agents can buy

Free MCP for ARC's agent-commerce benchmark: read stores and protocols; submit stores or agent runs.

Hosted MCP server `https://www.arcreport.ai/api/ask`, listed in the official MCP registry as `ai.arcreport/ask`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find stores** (`tools.ask_find_stores.search`): Call this when you need to pick a store for a product need and want one where a saved check shows an agent reached checkout. Filters: category or q (shopper words), min_grade (optional, default none), payment_method (optional: a payment handler id such as com.google.pay, or "google pay" or "shop pay"; keeps stores whose saved UCP profile declares it), in_product_data (optional: such as ["returns"]; keeps stores whose product data states it, from ARC's dated daily check), limit (default 5). Returns total, the store hosts with checked_at and grade, and a full_list link; with payment_method, also
