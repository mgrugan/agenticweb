# GotCashback

Compare cashback rates from 100+ portals in 40+ countries and find discounted gift cards.

Hosted MCP server `https://mcp.gotcashback.com`, listed in the official MCP registry as `com.gotcashback/gotcashback`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Supported countries** (`search.gotcashback_get_countries.get`): Returns the countries GotCashback covers, each with the lowercase ISO 3166-1 alpha-2 'code' to pass as country_code to the other tools (the United Kingdom is 'gb'). Use it only to confirm whether a country is supported or which code to use; it is not needed before store, cashback or gift card lookups — those tools accept country_code directly and search all countries when it is omitted.
- **Credit cards** (`search.gotcashback_get_credit_cards.get`): Returns the credit cards GotCashback tracks, with what is needed to compare them: issuer, network, personal or business, reward currency, base and top bonus rates, the current sign-up bonus (with its estimated value, spend requirement and whether it is a record high), annual fee, intro and regular APR, foreign transaction fee, images and links. Use it for 'best no annual fee credit cards', 'compare Chase cards', 'which cards earn most on dining', 'best business card sign-up bonuses', or to find a card by name ('Sapphire Preferred') before calling get_credit_card_by_id. All filters are optional
