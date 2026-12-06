# com.cordering/whitelabel-ordering

Order food from Cordering white-label restaurants: browse menus, confirm, then place an order.

Hosted MCP server `https://wl-mcp.cordering.com/mcp`, listed in the official MCP registry as `com.cordering/whitelabel-ordering`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Show a menu** (`places.whitelabel_ordering_list_menu.get`): Show the restaurant's menu to the user as a visual HTML document — a horizontally-scrollable category strip with item photos, names and prices. Present the returned HTML by opening it as an HTML artifact; do NOT paste the markup into the chat as text. (Ordering does not require this — prepare_order resolves item names on its own.)
- **List restaurants** (`places.whitelabel_ordering_list_vendors.get`): Find restaurants (vendors) available for ordering. This is the discovery entry point: each card shows the clientId and vendorId that list_menu and prepare_order need. Call it with no arguments to list every restaurant — that is the normal case. Returns a complete, self-contained HTML document of vendor cards (logo, address, phone, delivery fee) — restaurants open today first in colour, those closed today greyed out at the bottom. Present the returned HTML to the user by opening it as an HTML artifact; do not paste the markup into the chat.
- **List signed-in accounts** (`places.whitelabel_ordering_list_accounts.get`): Show which accounts are signed in, per restaurant, and which one is active. Useful when the user keeps separate work and personal accounts.
