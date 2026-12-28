# waiter24.ai restaurants

Restaurant menus, allergens, hours, delivery, orders: directory + one MCP server per venue

Hosted MCP server `https://waiter24.ai/mcp`, listed in the official MCP registry as `ai.waiter24/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a waiter24 restaurant** (`places.mcp_find_restaurants.search`): Search the restaurants on waiter24.ai that agreed to be listed publicly, by name/address words and/or city. Returns each venue's address, website, public page and — when it runs one — its own MCP endpoint to connect to for the menu.
