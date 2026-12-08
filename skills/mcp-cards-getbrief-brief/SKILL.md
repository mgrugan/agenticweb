# Brief

Indian credit card rules for AI agents: which card to use, caps, transfers, bank changes. All dated.

Hosted MCP server `https://getbrief.cards/mcp`, listed in the official MCP registry as `cards.getbrief/brief`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Indian credit cards** (`finance.brief_search_cards.search`): Finds Indian credit cards by name, issuer, network, fee band, by list (secured against a deposit, lifetime free, for students, zero forex, cashback, RuPay on UPI, fuel, rent and more) and three filters: forex markup of 1% or under, lounge access, transfer partners. Each card comes with its slug, annual and joining fee, base earn, one line of facts, whether it is lifetime free, secured or for students, grade, check date, source and its page on getbrief.cards. Cards no longer issued are left out unless include_discontinued is true. Use a slug from here in every other call.
