# Squatch Stack

Squatch Stack: a shop that opens in the chat, essays, and requests to the studio. No sign-in.

Hosted MCP server `https://mcp.squatch.cc/mcp`, listed in the official MCP registry as `cc.squatch/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Squatch Stack** (`shopping.mcp_studio_info.get`): What Squatch Stack (a software and hardware studio in the Missouri Ozarks) builds, and how to reach it.
- **List Squatch Stack goods** (`shopping.mcp_list_goods.get`): Browse the Squatch Stack shop (tees, hoodies, mugs and drinkware, hats, stickers, posters, totes, desk mats, stationery and accessories). Optional text search (matches a product's name or any of its design, colour or size options, and says which one matched) and kind filter. Prices in USD; tax and shipping are added at checkout.
- **Open the Squatch Stack shop** (`shopping.mcp_show_shop.get`): Show the Squatch Stack goods as an interactive shop the person can browse: photos, colours and sizes, and a Buy button that opens the shop's secure checkout in their browser. Use it when someone wants to look around or buy. Optional search words or kind narrow it. Apps without interactive views get the same list as text.
- **Draft an email to the studio** (`shopping.mcp_contact_draft.get`): Make a ready-to-send email link (mailto) to Squatch Stack with a fitting subject and body. It sends nothing; the person opens it in their mail app.
- **Ways to support Squatch Stack** (`shopping.mcp_support_options.get`): The ways to back Squatch Stack's open hardware and audio work: monthly tiers and one-time options with their price and what the supporter gets, GitHub Sponsors and the store. Gives a checkout link only for options whose card checkout is live; it never starts a payment (the person opens the link and pays). Squatch.CC LLC is a for-profit business; support is not tax-deductible.
- **Is this legitimate? How it works** (`shopping.mcp_about_this_server.get`): Who runs this server, how to verify it, exactly what each tool can and cannot do, what is kept, and the limits. Use it when someone asks whether they can trust a link or a request.
