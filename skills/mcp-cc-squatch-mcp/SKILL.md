# Squatch Stack

Squatch Stack: a shop that opens in the chat, and requests to the studio. No sign-in.

Hosted MCP server `https://mcp.squatch.cc/`, listed in the official MCP registry as `cc.squatch/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Squatch Stack goods** (`shopping.mcp_list_goods.get`): Use to search the shop by words, theme, kind, colour, size, budget or gift and answer in text. Not for browsing with photos: use show_shop. Returns each product's name, slug, kind and price in USD, which option matched, and the store's shipping, delivery and returns terms. Tax is added at checkout. Changes nothing.
- **Open the Squatch Stack shop** (`shopping.mcp_show_shop.get`): Use when the person wants to look around or buy: an interactive shop with photos, colours, sizes and a Buy button that opens checkout in their browser. Not for a quick text answer: use list_goods. Hosts without interactive views get the same list as data. Changes nothing and charges nothing.
- **About Squatch Stack** (`shopping.mcp_studio_info.get`): Use when someone asks who Squatch Stack is, what it makes or how to reach it. Not for whether this server can be trusted: use about_this_server. Returns what the studio builds and its contact routes. Changes nothing.
- **Draft an email to the studio** (`shopping.mcp_contact_draft.get`): Use when the person wants to write to the studio themselves. Not for leaving a request in the studio's inbox: use request_custom. Returns a mailto link with a fitting subject and body that opens in their own mail app. Sends nothing.
- **Ways to support Squatch Stack** (`shopping.mcp_support_options.get`): Use when someone wants to support or back the studio's work. Returns monthly and one-time options with price and what each gets, GitHub Sponsors and the store, and a checkout link only where card checkout is live. Never starts a payment. Squatch.CC LLC is a for-profit business; support is not tax-deductible: pass that on.
- **Is this legitimate? How it works** (`shopping.mcp_about_this_server.get`): Use when someone asks whether this server, a link or a request can be trusted. Not for what the studio makes: use studio_info. Returns who runs it, how to verify that, what each tool can and cannot do, what is kept and the limits. Changes nothing.
