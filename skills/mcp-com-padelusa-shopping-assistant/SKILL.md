# Padel USA

Padel USA shopping assistant: find the right padel racket and gear, build a cart, check out.

Hosted MCP server `https://mcp.padelusa.com/mcp`, listed in the official MCP registry as `com.padelusa/shopping-assistant`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Racket Finder quiz** (`search.shopping_assistant_racket_quiz.get`): Shows the Padel USA Racket Finder as a tappable quiz card (level, style, feel, arm comfort, budget...). The shopper answers with a few taps and the card shows the 3 best-fitting rackets with Shop now buttons. Use it only when the shopper asks to take the quiz or wants to answer the questions themselves; otherwise fill in the answers yourself and call find_racket.
- **Find my padel racket** (`search.shopping_assistant_find_racket.search`): Recommends the 3 best-fitting padel rackets for a player from the Padel USA store (in-stock rackets only; Padel USA ships within the United States). Uses the same matching engine as the Racket Finder on padelusa.com, ranked purely on fit to the player. Answer the Finder's questions yourself from what the shopper already said, instead of interviewing them: e.g. "I play 3 times a week and love to smash" = level intermediate, style aggressive; "my elbow hurts" = injury sometimes; "I'm new" = beginner; "under $200" = max_price_usd 200. Call it as soon as you can infer the level; ask at most one sh
- **Search Padel USA gear** (`search.shopping_assistant_search_products.search`): Finds in-stock padel gear at Padel USA other than a racket fit: shoes, balls, bags, overgrips, accessories, bundles (and rackets by name or brand). Returns up to 6 items with price, available sizes/options with their variant_id, and links. For racket recommendations use find_racket instead.
- **Build my padel kit** (`search.shopping_assistant_build_kit.get`): Completes a racket with what the player needs: balls, an overgrip, a bag, and shoes when a US shoe size is given. One in-stock pick per slot with a short reason and its variant_id, ready for add_to_cart.
