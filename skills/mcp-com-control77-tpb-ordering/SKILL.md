# The Purple Bear ordering

Menu, prices and checkout links for The Purple Bear.

Hosted MCP server `https://tpb.control77.com/mcp`, listed in the official MCP registry as `com.control77.tpb/ordering`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Business info** (`tools.ordering_get_business_info.get`): Use first, before searching the menu or building an order. Returns who this business is: each location with its id, address, phone and hours, whether it is open now and taking online orders, pickup and delivery, and the rules agents must follow.
- **Search the menu** (`tools.ordering_search_menu.search`): Use when the customer names a dish, a craving or a category, or to list the menu (leave query empty). Searches names, descriptions, categories and tags. Returns item ids, prices, availability now and the option groups create_checkout_link needs.
